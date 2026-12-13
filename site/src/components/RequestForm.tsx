import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent } from 'react';
import { REQUEST_IDS, SERVICES, numerals, type Dict, type Lang } from '../i18n';
import { CONTACT_EMAIL, WHATSAPP, asset } from '../config';
import { WA_HELLO, waLink } from '../whatsapp';
import { MarkA } from '../brand';
import { WaLogo } from './WaLogo';
import { Title, reducedMotion } from '../ui';

type Status = 'idle' | 'sending' | 'ok';
type Field = 'email' | 'tel';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,24}$/;
const PAX = ['1', '2', '3', '4', '5', '6', '7', '8+'];
const LOCALE: Record<Lang, string> = { fr: 'fr-FR', en: 'en-GB', es: 'es-ES', ar: 'ar' };
const digits = (s: string) => (s.match(/\p{Nd}/gu) ?? []).length;

/** Un mot de la maison à chaque choix, comme une réponse du concierge. */
const MOTS: Record<Lang, string[]> = {
  fr: ['Excellent choix.', 'Avec plaisir.', 'C’est noté.', 'Belle idée.'],
  en: ['Excellent choice.', 'With pleasure.', 'Noted.', 'Lovely idea.'],
  es: ['Excelente elección.', 'Con mucho gusto.', 'Anotado.', 'Buena idea.'],
  ar: ['اختيار ممتاز.', 'بكل سرور.', 'تم التسجيل.', 'فكرة جميلة.'],
};
/** Raccourcis de date. */
const QUAND: Record<Lang, [string, string, string]> = {
  fr: ['Aujourd’hui', 'Demain', 'Ce week-end'],
  en: ['Today', 'Tomorrow', 'This weekend'],
  es: ['Hoy', 'Mañana', 'Este fin de semana'],
  ar: ['اليوم', 'غدًا', 'نهاية الأسبوع'],
};
/** Date locale au format AAAA-MM-JJ, décalée de n jours. */
const jour = (n: number) => {
  const t = new Date();
  t.setDate(t.getDate() + n);
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
};
/** Aujourd'hui, demain, et le samedi qui vient (aujourd'hui si l'on est déjà le week-end). */
const raccourcis = () => {
  const j = new Date().getDay();
  return [jour(0), jour(1), jour(j === 6 || j === 0 ? 0 : 6 - j)];
};
/**
 * La demande, en trois temps courts : l'occasion, le moment, le contact.
 * La carte est un carton d'invitation : un médaillon au monogramme posé sur son bord, et en tête la demande qui se compose
 * à mesure des réponses. À l'envoi, le médaillon reçoit le cachet de cire.
 * À côté, les lignes directes : WhatsApp, téléphone, e-mail.
 */
export function RequestForm({
  d,
  lang,
  service,
  onService,
}: {
  d: Dict;
  lang: Lang;
  service: number;
  onService: (i: number) => void;
}) {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<Status>('idle');
  // wa : l'envoi a échoué, la demande peut partir par WhatsApp à la place.
  const [error, setError] = useState<{ text: string; field?: Field; wa?: boolean } | null>(null);
  const [ack, setAck] = useState(false);
  const [v, setV] = useState({ message: '', date: '', pax: '', nom: '', email: '', tel: '', piege: '' });
  // Nombre de choix faits par le visiteur : le mot du concierge change à chacun (aucun au chargement).
  const [choix, setChoix] = useState(0);
  const uid = useId();
  const panel = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const num = numerals(lang);
  const options = [...SERVICES.map((s) => d[s.key][0]), d.other];
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => {
    setV((p) => ({ ...p, [k]: e.target.value }));
    // Le message d'erreur s'efface dès que le champ fautif est corrigé.
    setError((er) => (er && er.field === k ? null : er));
  };

  // À chaque changement d'étape (ou à l'envoi), le focus suit le contenu qui vient d'apparaître.
  useEffect(() => {
    if (!moved.current) return;
    // L'étape visible seulement (les autres sont masquées) : sinon le focus tombe sur la page.
    panel.current
      ?.querySelector<HTMLElement>('fieldset:not([hidden]) [data-focus], .done [data-focus]')
      ?.focus({ preventScroll: true });
  }, [step, status]);

  const go = (n: number) => {
    moved.current = true;
    setError(null);
    setStep(n);
  };

  const dateLabel = v.date
    ? new Date(`${v.date}T12:00`).toLocaleDateString(LOCALE[lang], { weekday: 'long', day: 'numeric', month: 'long' })
    : '';

  /** La demande, rédigée pour WhatsApp : la maison sait tout de suite de quoi il s'agit. */
  const summary = () => {
    const sep = lang === 'fr' ? ' : ' : ': ';
    const lines = [WA_HELLO[lang](options[service] ?? d.other)];
    if (dateLabel) lines.push(`${d.l2}${sep}${dateLabel}`);
    if (v.pax) lines.push(d.pax(v.pax));
    if (v.nom.trim()) lines.push(`${d.l1}${sep}${v.nom.trim()}`);
    if (v.message.trim()) lines.push('', v.message.trim());
    return lines.join('\n');
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (status === 'sending') return;
    if (step < 2) return go(step + 1);
    const email = v.email.trim();
    const tel = v.tel.trim();
    if (!email && !tel) return setError({ text: d.errContact, field: 'email' });
    if (email && !EMAIL_RE.test(email)) return setError({ text: d.errEmail, field: 'email' });
    if (tel && digits(tel) < 8) return setError({ text: d.errTel, field: 'tel' });

    setStatus('sending');
    setError(null);
    const known: Record<string, { text: string; field?: Field }> = {
      contact_requis: { text: d.errContact, field: 'email' },
      email_invalide: { text: d.errEmail, field: 'email' },
      tel_invalide: { text: d.errTel, field: 'tel' },
      trop_de_demandes: { text: d.errRate },
      trop_de_tentatives: { text: d.errRate },
    };
    // 1. La demande va droit dans le CRM de la maison (amane.paris/api/demande, relayé par le serveur du site).
    try {
      const r = await fetch('/api/demande', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          nom: v.nom.trim(),
          email,
          tel,
          service: REQUEST_IDS[service] ?? 'autre',
          date: v.date,
          passagers: v.pax,
          langue: lang,
          message: v.message.trim(),
          website: v.piege,
        }),
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok) {
        moved.current = true;
        setAck(false);
        window.dispatchEvent(new CustomEvent('amane:demande')); // mesure (public/mesure.js), si activée
        return setStatus('ok');
      }
      if (known[j.error]) {
        setStatus('idle');
        return setError(known[j.error]);
      }
    } catch {
      /* CRM injoignable : on passe au formulaire du site ci-dessous. */
    }
    // 2. Repli : le formulaire du site (e-mails), puis WhatsApp s'il n'est pas configuré.
    try {
      const r = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          nom: v.nom.trim(),
          email,
          tel,
          service: REQUEST_IDS[service] ?? 'autre',
          date: v.date,
          passagers: v.pax,
          langue: lang,
          message: v.message.trim(),
          a_laisser_vide: v.piege,
        }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) {
        setStatus('idle');
        return setError(known[j.error] ?? { text: d.errSend, wa: true });
      }
      moved.current = true;
      setAck(Boolean(j.ack));
      window.dispatchEvent(new CustomEvent('amane:demande'));
      setStatus('ok');
    } catch {
      setStatus('idle');
      setError({ text: d.errSend, wa: true });
    }
  }

  // Le champ fautif reçoit le focus ; l'erreur lui est reliée par aria-describedby.
  useEffect(() => {
    if (error?.field) document.getElementById(`${uid}-${error.field}`)?.focus();
  }, [error, uid]);

  const again = () => {
    moved.current = true;
    setV((p) => ({ ...p, message: '', date: '', pax: '' }));
    setStatus('idle');
    setStep(0);
  };

  // Entrée dans un champ d'une étape intermédiaire : on avance, on n'envoie pas.
  const onEnter = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && step < 2) {
      e.preventDefault();
      go(step + 1);
    }
  };

  const invalid = (f: Field) => (error?.field === f ? true : undefined);
  const describedBy = (f: Field) => `${uid}-hint${error?.field === f ? ` ${uid}-err` : ''}`;
  const sent = status === 'ok';

  const recap = [dateLabel, v.pax ? d.pax(v.pax) : '', v.nom.trim()].filter(Boolean);
  const pax = v.pax ? parseInt(v.pax, 10) : 0;
  const dates = raccourcis();

  return (
    <section className="sec demande" id="demande" data-tone="dark" aria-labelledby="at">
      <div className="demande__grille">
        <div className="demande__cote">
          <p className="k eb rv">{d.ak}</p>
          <Title id="at" html={d.at} />
          <p className="lead rv">{d.ap}</p>
          <ul className="engagements rv">
            {d.aEng.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>

          {(WHATSAPP || CONTACT_EMAIL) && (
            <div className="direct">
              <p className="k">{d.direct}</p>
              <div className="direct__liens">
                {/* WhatsApp, sans numéro affiché : le logo seul, comme sur l'écran d'accueil d'un téléphone. */}
                {WHATSAPP && (
                  <a
                    className="pastille-wa"
                    href={waLink(WA_HELLO[lang](options[service] ?? d.other))}
                    target="_blank"
                    rel="noopener"
                    aria-label={d.wa}
                    title={d.wa}
                  >
                    <WaLogo />
                  </a>
                )}
                {CONTACT_EMAIL && (
                  <a className="ligne" href={`mailto:${CONTACT_EMAIL}`}>
                    <span className="ligne__nom">{d.lEmail}</span>
                    <span className="ligne__val" dir="ltr">
                      {CONTACT_EMAIL}
                    </span>
                    <i className="ligne__fleche" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Le parchemin : deux rouleaux à embouts d'or ; au défilement, la feuille se déroule du rouleau du bas
            (src/story.ts, « La demande »), puis le cachet de cire Amane s'y pose. */}
        {/* La scène : pendant le déroulement, le parchemin reste fixé à l'écran (position: sticky), à sa hauteur au plus. */}
        <div className="scene-parchemin">
          <div className="parchemin">
            <span className="rouleau rouleau--haut" aria-hidden="true" />
            <div className={`card${sent ? ' scellee' : ''}`} ref={panel}>
              {/* La demande se compose ici, à mesure des réponses. */}
              {/* Le médaillon au monogramme : la cire Amane s'y pose quand le parchemin est déroulé (styles.css, « Cachet de cire »). */}
              <span className="medaillon" aria-hidden="true">
                <MarkA />
                <span className="cire" />
                <i className="medaillon__onde" />
                {/* Des paillettes d'or jaillissent du cachet à l'envoi */}
                {Array.from({ length: 12 }, (_, k) => (
                  <i
                    className="paillette"
                    key={k}
                    style={{ '--a': `${k * 30 + (k % 2) * 12}deg`, '--k': k } as CSSProperties}
                  />
                ))}
              </span>
              <div className="recap" aria-hidden="true">
                <p className="k">{d.cardTitle}</p>
                {/* La clé change avec la réponse : le mot s'efface et le nouveau s'écrit, comme à la plume. */}
                <p className="recap__service" key={service}>
                  {options[service] ?? d.other}
                </p>
                {choix > 0 && (
                  <p className="recap__mot" key={`mot-${choix}`}>
                    {MOTS[lang][(choix - 1) % MOTS[lang].length]}
                  </p>
                )}
                <p className="recap__details">
                  {recap.length ? (
                    recap.map((x, i) => (
                      <span key={x} style={{ '--i': i } as CSSProperties}>
                        {i > 0 && <b> · </b>}
                        {x}
                      </span>
                    ))
                  ) : (
                    <span key="vide">{d.cardEmpty}</span>
                  )}
                </p>
                <span className="ornement" />
              </div>

              {sent ? (
                <div className="done" role="status">
                  {/* Le cachet de cire Amane apposé sur la demande (film généré avec Higgsfield) : joué une fois, il s'arrête sur le sceau. */}
                  <video
                    className="done__cachet"
                    src={asset('video/cachet.mp4')}
                    poster={asset('img/cachet-papier.jpg')}
                    playsInline
                    preload="auto"
                    aria-hidden="true"
                    ref={(el) => {
                      if (!el) return;
                      el.muted = true;
                      if (!reducedMotion()) el.play().catch(() => {});
                    }}
                  />
                  <Title as="h3" html={d.okT} className="in" />
                  <p data-focus tabIndex={-1}>
                    {d.okP}
                  </p>
                  {ack && <p>{d.okAck}</p>}
                  <div className="done__suite">
                    {WHATSAPP && (
                      <a className="btn wa" href={waLink(summary())} target="_blank" rel="noopener">
                        {d.waGo}
                      </a>
                    )}
                    <button className="btn ghost" type="button" onClick={again}>
                      {d.again}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <div className="progression">
                    <p className="progression__ou" aria-hidden="true">
                      {d.etape} {num[step]} / {num[2]}
                      <span> · {d.stepNames[step]}</span>
                    </p>
                    <div className="piste">
                      <ol className="etapes" aria-label={d.ak}>
                        {d.stepNames.map((name, i) => (
                          <li
                            key={i}
                            className={i === step ? 'on' : i < step ? 'vu' : undefined}
                            aria-current={i === step ? 'step' : undefined}
                          >
                            <b aria-hidden="true">{num[i]}</b>
                            <span>{name}</span>
                          </li>
                        ))}
                      </ol>
                      {/* Le jeton d'or avance au bout de l'étape en cours */}
                      <span className="jeton" aria-hidden="true" style={{ '--s': step } as CSSProperties} />
                    </div>
                  </div>

                  <fieldset className="etape" hidden={step !== 0}>
                    <legend data-focus tabIndex={-1}>
                      {d.l3}
                    </legend>
                    <div className="choix choix--tuiles">
                      {options.map((o, i) => (
                        <label key={i} style={{ '--i': i } as CSSProperties}>
                          <input
                            type="radio"
                            name="service"
                            checked={service === i}
                            onChange={() => {
                              onService(i);
                              setChoix((c) => c + 1);
                            }}
                          />
                          <span>{o}</span>
                        </label>
                      ))}
                    </div>
                    <div className="f">
                      <label htmlFor={`${uid}-msg`}>{d.l6}</label>
                      <textarea
                        id={`${uid}-msg`}
                        rows={3}
                        maxLength={4000}
                        value={v.message}
                        onChange={set('message')}
                      />
                    </div>
                  </fieldset>

                  <fieldset className="etape" hidden={step !== 1}>
                    <legend className="vh">{d.stepNames[1]}</legend>
                    <div className="f">
                      <label htmlFor={`${uid}-date`}>{d.l2}</label>
                      <div className="quand" role="group" aria-label={d.l2}>
                        {QUAND[lang].map((q, i) => (
                          <button
                            key={q}
                            type="button"
                            style={{ '--i': i } as CSSProperties}
                            aria-pressed={v.date === dates[i] && (i < 2 || dates[2] !== dates[0])}
                            onClick={() => setV((p) => ({ ...p, date: raccourcis()[i] }))}
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                      <input
                        id={`${uid}-date`}
                        type="date"
                        min={dates[0]}
                        data-focus
                        value={v.date}
                        onChange={set('date')}
                        onKeyDown={onEnter}
                      />
                    </div>
                    <div className="f">
                      <span className="f__label" id={`${uid}-pax`}>
                        {d.l4}
                      </span>
                      <div className="choix serre" role="group" aria-labelledby={`${uid}-pax`} dir="ltr">
                        {PAX.map((n) => (
                          <label key={n}>
                            <input
                              type="radio"
                              name="passagers"
                              checked={v.pax === n}
                              onChange={() => setV((p) => ({ ...p, pax: n }))}
                            />
                            <span>{n}</span>
                          </label>
                        ))}
                      </div>
                      {/* Les places se remplissent, une silhouette par passager */}
                      <div className="places" aria-hidden="true" dir="ltr">
                        {PAX.map((n, k) => (
                          <i key={n} className={k < pax ? 'on' : undefined} style={{ '--i': k } as CSSProperties} />
                        ))}
                        {v.pax === '8+' && <b>+</b>}
                      </div>
                    </div>
                  </fieldset>

                  <fieldset className="etape" hidden={step !== 2}>
                    <legend className="vh">{d.stepNames[2]}</legend>
                    <div className="f">
                      <label htmlFor={`${uid}-nom`}>{d.l1}</label>
                      <input
                        id={`${uid}-nom`}
                        data-focus
                        autoComplete="name"
                        maxLength={120}
                        value={v.nom}
                        onChange={set('nom')}
                      />
                    </div>
                    <div className="fr2">
                      <div className="f">
                        <label htmlFor={`${uid}-email`}>{d.lEmail}</label>
                        <input
                          id={`${uid}-email`}
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          dir="ltr"
                          maxLength={200}
                          value={v.email}
                          onChange={set('email')}
                          aria-invalid={invalid('email')}
                          aria-describedby={describedBy('email')}
                        />
                      </div>
                      <div className="f">
                        <label htmlFor={`${uid}-tel`}>{d.lTel}</label>
                        <input
                          id={`${uid}-tel`}
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          dir="ltr"
                          maxLength={40}
                          value={v.tel}
                          onChange={set('tel')}
                          aria-invalid={invalid('tel')}
                          aria-describedby={describedBy('tel')}
                        />
                      </div>
                    </div>
                    <p className="hintline" id={`${uid}-hint`}>
                      {d.contactHint}
                    </p>
                    <p className="priv">{d.privacy}</p>
                  </fieldset>

                  {/* Champ piège : invisible, hors tabulation ; un humain ne le remplit jamais. */}
                  <div className="hp" aria-hidden="true">
                    <input tabIndex={-1} autoComplete="off" value={v.piege} onChange={set('piege')} />
                  </div>

                  <div className="send">
                    {step > 0 && (
                      <button className="link" type="button" onClick={() => go(step - 1)}>
                        {d.back}
                      </button>
                    )}
                    <button
                      className={`btn${step === 2 && status !== 'sending' ? ' pret' : ''}${status === 'sending' ? ' envoi' : ''}`}
                      type="submit"
                      aria-disabled={status === 'sending'}
                    >
                      {step < 2 ? d.next : status === 'sending' ? d.sending : d.send}
                    </button>
                    <p className="err" id={`${uid}-err`} role="alert">
                      {error?.text ?? ''}
                    </p>
                    {error?.wa && WHATSAPP && (
                      <a className="btn ghost wa wa-alt" href={waLink(summary())} target="_blank" rel="noopener">
                        {d.waAlt}
                      </a>
                    )}
                  </div>
                </form>
              )}
            </div>
            <span className="rouleau rouleau--bas" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
