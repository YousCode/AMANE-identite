/*
 * Amane : mesure d'audience et des demandes (Google Analytics 4, Google Ads), avec consentement.
 *
 * Inactif tant que window.AMANE_MESURE n'est pas défini (identifiants posés au build, voir prerender.mjs).
 * Rien n'est chargé chez Google avant l'accord du visiteur (bandeau en bas de page) ; le choix est gardé
 * six mois sur l'appareil. Les conversions mesurées :
 *   demande   formulaire envoyé (événement « amane:demande » émis par le site)
 *   whatsapp  clic vers wa.me
 *   appel     clic vers tel:
 */
(function () {
  var C = window.AMANE_MESURE;
  if (!C || (!C.ga4 && !C.ads)) return;
  var CLE = 'amane.consentement';
  var DUREE = 182 * 864e5;
  var lang = (document.documentElement.lang || 'fr').slice(0, 2);
  var T = {
    fr: ['Nous mesurons la fréquentation et les demandes pour améliorer le site et nos annonces. Acceptez-vous ?', 'Accepter', 'Refuser'],
    en: ['We measure visits and requests to improve the site and our ads. Do you accept?', 'Accept', 'Decline'],
    es: ['Medimos las visitas y las solicitudes para mejorar el sitio y nuestros anuncios. ¿Acepta?', 'Aceptar', 'Rechazar'],
    ar: ['نقيس الزيارات والطلبات لتحسين الموقع وإعلاناتنا. هل توافق؟', 'موافق', 'رفض'],
  }[lang] || null;
  var t = T || ['Nous mesurons la fréquentation et les demandes pour améliorer le site et nos annonces. Acceptez-vous ?', 'Accepter', 'Refuser'];

  function lire() {
    try {
      var v = JSON.parse(localStorage.getItem(CLE) || 'null');
      return v && Date.now() - v.at < DUREE ? v.ok : null;
    } catch (e) { return null; }
  }
  function ecrire(ok) { try { localStorage.setItem(CLE, JSON.stringify({ ok: ok, at: Date.now() })); } catch (e) {} }

  var pret = false;
  var file = [];
  function gtag() { window.dataLayer.push(arguments); }
  function charger() {
    if (pret) return;
    pret = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = gtag;
    gtag('consent', 'default', { ad_storage: 'granted', analytics_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' });
    gtag('js', new Date());
    if (C.ga4) gtag('config', C.ga4);
    if (C.ads) gtag('config', C.ads);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(C.ga4 || C.ads);
    document.head.appendChild(s);
    file.forEach(function (f) { f(); });
    file = [];
  }
  function mesurer(nom, conv) {
    var go = function () {
      gtag('event', nom === 'demande' ? 'generate_lead' : nom, { event_category: 'contact', page_path: location.pathname });
      if (C.ads && conv) gtag('event', 'conversion', { send_to: C.ads + '/' + conv });
    };
    if (lire() === true) { if (pret) go(); else file.push(go); }
  }

  window.addEventListener('amane:demande', function () { mesurer('demande', C.convDemande); });
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (/^https:\/\/wa\.me\//.test(h)) mesurer('whatsapp', C.convWhatsapp);
    else if (/^tel:/.test(h)) mesurer('appel', C.convAppel);
  }, true);

  function bandeau() {
    var b = document.createElement('div');
    b.className = 'consentement';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-label', String(t[0]).split('.')[0]);
    b.innerHTML = '<p></p><div><button type="button" data-ok="1"></button><button type="button" data-ok="0"></button></div>';
    b.querySelector('p').textContent = t[0];
    b.querySelector('[data-ok="1"]').textContent = t[1];
    b.querySelector('[data-ok="0"]').textContent = t[2];
    var st = document.createElement('style');
    st.textContent = '.consentement{position:fixed;z-index:9999;left:16px;right:16px;bottom:16px;max-width:520px;margin:0 auto;background:#F6F1E8;color:#15110F;border:1px solid #B8955C;box-shadow:0 18px 40px -18px rgba(59,12,21,.55);padding:16px 18px;font:400 14px/1.5 Jost,system-ui,sans-serif;display:flex;gap:14px;align-items:center;flex-wrap:wrap}.consentement p{margin:0;flex:1 1 260px}.consentement div{display:flex;gap:8px}.consentement button{font:500 11px Jost,system-ui,sans-serif;letter-spacing:.18em;text-transform:uppercase;padding:10px 14px;border:1px solid #B8955C;background:#5B1622;color:#F6F1E8;cursor:pointer}.consentement button[data-ok="0"]{background:transparent;color:#5B1622}';
    document.head.appendChild(st);
    b.addEventListener('click', function (e) {
      var o = e.target && e.target.getAttribute && e.target.getAttribute('data-ok');
      if (o === null || o === undefined) return;
      ecrire(o === '1');
      b.remove();
      if (o === '1') charger();
    });
    document.body.appendChild(b);
  }

  // Retirer ou changer son choix aussi facilement que le donner (CNIL) : lien « Cookies » du pied de page.
  window.amaneCookies = function () {
    try { localStorage.removeItem(CLE); } catch (e) {}
    if (pret) location.reload(); else if (!document.querySelector('.consentement')) bandeau();
  };
  function lienPied() {
    document.querySelectorAll('[data-cookies]').forEach(function (el) {
      el.hidden = false;
      el.addEventListener('click', function (e) { e.preventDefault(); window.amaneCookies(); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lienPied);
  else lienPied();

  var choix = lire();
  if (choix === true) charger();
  else if (choix === null) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bandeau);
    else bandeau();
  }
})();
