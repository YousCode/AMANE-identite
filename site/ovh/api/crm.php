<?php

/**
 * amane.paris/crm — le CRM de l'équipe, servi sous l'adresse du site.
 *
 * Le CRM (dépôt AMANE-crm) tourne sur son serveur Node (Railway), que l'hébergement OVH ne fait pas
 * tourner. Ce relais transmet tel quel, de serveur à serveur, ce que le navigateur demande :
 *
 *   /crm, /crm/…          → la page du CRM (le serveur CRM la sert lui-même à /crm)
 *   /api/… (sauf /api/lead, qui reste le formulaire du site) → l'API du CRM
 *   /d/…, /espace/…       → les pages publiques du CRM (devis partagé, espace client)
 *
 * Le navigateur ne voit qu'amane.paris : la session (cookie amane_s, HttpOnly, Secure, SameSite=Lax)
 * est posée sur amane.paris, iPhone compris. L'adresse du serveur CRM vient de CRM_URL, dans
 * amane-config.php (au-dessus de www/) ; elle n'apparaît jamais dans une page.
 *
 * Les règles de réécriture sont dans le .htaccess à la racine du site (règle 5).
 */

declare(strict_types=1);

ini_set('display_errors', '0');

require __DIR__ . '/_lib/lead.php';

/** Réponse d'erreur, en HTML pour la page du CRM, en JSON pour l'API. */
function echec(int $status, string $code, string $message): never
{
    http_response_code($status);
    header('Cache-Control: no-store');
    $uri = (string) ($_SERVER['REQUEST_URI'] ?? '');
    if (preg_match('#^/api/#i', $uri)) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['error' => $code, 'message' => $message], JSON_UNESCAPED_UNICODE);
    } else {
        header('Content-Type: text/html; charset=utf-8');
        echo '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
            . '<title>Amane · CRM</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;'
            . 'background:#3B0C15;color:#F6F1E8;font:16px/1.5 system-ui,sans-serif;text-align:center;padding:24px">'
            . '<div><p style="letter-spacing:.24em;text-transform:uppercase;color:#B8955C;font-size:12px">Amane</p>'
            . '<p>' . htmlspecialchars($message, ENT_QUOTES) . '</p>'
            . '<p><a href="/crm" style="color:#B8955C">Réessayer</a></p></div></body>';
    }
    exit;
}

$config = \Amane\Lead\chargerConfig(dirname(__DIR__, 2) . '/amane-config.php');
$amont = rtrim(trim((string) ($config['CRM_URL'] ?? '')), '/');
if (!preg_match('#^https://[a-z0-9.-]+(:\d+)?$#i', $amont)) {
    error_log('[crm] CRM_URL absente ou invalide');
    echec(503, 'crm_off', 'Le CRM n’est pas encore relié. Merci de réessayer dans quelques minutes.');
}
if (!function_exists('curl_init')) {
    error_log('[crm] extension curl absente');
    echec(503, 'crm_off', 'Le CRM est momentanément indisponible.');
}

// 1. Le chemin demandé, traduit pour le serveur CRM.
$uri = (string) ($_SERVER['REQUEST_URI'] ?? '/');
$chemin = (string) parse_url($uri, PHP_URL_PATH);
$requete = (string) (parse_url($uri, PHP_URL_QUERY) ?? '');
// Le serveur CRM sert lui-même la page à /crm : les chemins passent tels quels.
// /api/demande : le formulaire du site dépose la demande dans le CRM (route /api/lead du CRM,
// qui accepte un appel de même origine : l'origine est vérifiée ci-dessous, l'IP du visiteur transmise).
if (preg_match('#^/api/demande/?$#i', $chemin)) {
    $cible = '/api/lead';
} elseif (preg_match('#^/crm(/.*)?$#i', $chemin)) {
    $cible = '/crm' . substr($chemin, 4);
} elseif (preg_match('#^/(api|d|espace)/#i', $chemin) && !preg_match('#^/api/(lead(\.php)?|crm\.php)/?$#i', $chemin)) {
    $cible = $chemin;
} else {
    echec(404, 'introuvable', 'Page introuvable.');
}
if (str_contains($cible, '..')) {
    echec(400, 'chemin_invalide', 'Adresse invalide.');
}
$url = $amont . $cible . ($requete !== '' ? '?' . $requete : '');

// 2. Écritures : si le navigateur annonce son origine, ce doit être ce site (protection CSRF,
//    faite ici puisque le CRM, derrière le relais, ne voit plus l'origine du navigateur).
$methode = strtoupper((string) ($_SERVER['REQUEST_METHOD'] ?? 'GET'));
$origine = (string) ($_SERVER['HTTP_ORIGIN'] ?? '');
$hote = strtolower((string) ($_SERVER['HTTP_HOST'] ?? ''));
if ($origine !== '' && strtolower((string) parse_url($origine, PHP_URL_HOST)) !== preg_replace('/:\d+$/', '', $hote)) {
    echec(403, 'origine_refusee', 'Origine non autorisée.');
}
if ($methode === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// 3. En-têtes transmis : ceux du navigateur, sans ceux qui décrivent la connexion elle-même.
$retires = ['host', 'origin', 'connection', 'content-length', 'accept-encoding', 'transfer-encoding',
    'keep-alive', 'upgrade', 'te', 'trailer', 'proxy-authorization', 'x-forwarded-for',
    'x-forwarded-host', 'x-forwarded-proto', 'x-real-ip', 'forwarded'];
$entetes = [];
foreach ($_SERVER as $cle => $valeur) {
    if (!is_string($valeur)) continue;
    if (str_starts_with($cle, 'HTTP_')) {
        $nom = strtolower(str_replace('_', '-', substr($cle, 5)));
    } elseif ($cle === 'CONTENT_TYPE') {
        $nom = 'content-type';
    } else {
        continue;
    }
    if (in_array($nom, $retires, true)) continue;
    $entetes[] = $nom . ': ' . $valeur;
}
$ip = \Amane\Lead\ipDuVisiteur($_SERVER);
if ($ip !== '') $entetes[] = 'X-Forwarded-For: ' . $ip;
$entetes[] = 'X-Forwarded-Host: ' . $hote;
$entetes[] = 'X-Forwarded-Proto: https';
$entetes[] = 'Expect:';

// 4. L'appel au CRM.
$corps = in_array($methode, ['GET', 'HEAD'], true) ? null : (string) file_get_contents('php://input');
$recus = [];
$curl = curl_init($url);
curl_setopt_array($curl, [
    CURLOPT_CUSTOMREQUEST => $methode,
    CURLOPT_HTTPHEADER => $entetes,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_FOLLOWLOCATION => false,
    CURLOPT_ENCODING => '',
    CURLOPT_CONNECTTIMEOUT => 8,
    CURLOPT_TIMEOUT => 60,
    CURLOPT_NOBODY => $methode === 'HEAD',
    CURLOPT_HEADERFUNCTION => static function ($c, string $ligne) use (&$recus): int {
        $l = trim($ligne);
        if ($l === '' || str_starts_with($l, 'HTTP/')) {
            if (str_starts_with($l, 'HTTP/')) $recus = []; // nouvelle réponse (100 Continue…)
            return strlen($ligne);
        }
        $recus[] = $l;
        return strlen($ligne);
    },
]);
if ($corps !== null) curl_setopt($curl, CURLOPT_POSTFIELDS, $corps);
$reponse = curl_exec($curl);
if ($reponse === false) {
    error_log('[crm] CRM injoignable : ' . curl_errno($curl));
    echec(502, 'crm_injoignable', 'Le CRM ne répond pas pour l’instant. Merci de réessayer dans un instant.');
}
$status = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);

// 5. La réponse, rendue au navigateur.
http_response_code($status ?: 502);
$garder = ['content-type', 'set-cookie', 'cache-control', 'etag', 'last-modified', 'location',
    'content-disposition', 'x-robots-tag', 'x-content-type-options', 'content-security-policy',
    'vary', 'retry-after', 'expires', 'pragma'];
$aRobots = false;
foreach ($recus as $ligne) {
    $pos = strpos($ligne, ':');
    if ($pos === false) continue;
    $nom = strtolower(trim(substr($ligne, 0, $pos)));
    $valeur = trim(substr($ligne, $pos + 1));
    if (!in_array($nom, $garder, true)) continue;
    if ($nom === 'location') {
        // Une redirection vers le serveur CRM devient une redirection sur ce site.
        if (stripos($valeur, $amont) === 0) $valeur = substr($valeur, strlen($amont)) ?: '/crm';
        if ($valeur === '/') $valeur = '/crm';
    }
    if ($nom === 'x-robots-tag') $aRobots = true;
    header($nom . ': ' . $valeur, !in_array($nom, ['set-cookie', 'vary'], true));
}
if (!$aRobots) header('X-Robots-Tag: noindex, nofollow');
if ($methode !== 'HEAD') echo (string) $reponse;
