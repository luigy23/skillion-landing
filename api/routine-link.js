// /r/<código>: el enlace de una rutina compartida o de una de la biblioteca (SCRUM-717).
// Contrato: docs/rutinas_compartibles/README.md del repo skillapp.
//
// Enseña la rutina, cuenta la visita y, al tocar el botón, abre la tienda sin perder el enlace: en Android por el
// referrer de Play (routine%3D<código>) y en iPhone copiándolo, que la app recupera con el «Pegar» de iOS.
import { pickLang } from './pact-link.js'

const API = 'https://api.skillion.app/functions/v1/routine-link'
const SITE = 'https://skillion.app'
const APP_STORE = 'https://apps.apple.com/app/skillion-gamify-your-life/id6752905262'
const PLAY = 'https://play.google.com/store/apps/details?id=app.skillion'
const CODE = /^(?:[A-Za-z0-9]{6}|[A-Za-z0-9]+(?:-[A-Za-z0-9]+)+)$/
const ICON = /^assets\/images\/icons\/([a-z0-9_]+\.png)$/
const SHOWN = 7
const DAY = 1440

const T = {
  es: {
    by: (n) => `La rutina de ${n}`, ours: 'Una rutina de Skillion', someone: 'Te comparten una rutina',
    desc: 'Añádela a tu día en Skillion: cumple tareas reales, gana XP y haz crecer a tu personaje.',
    more: (n) => `y ${n} más`, block: 'Bloque', gone: 'Esta rutina ya no está disponible',
    outage: 'Te comparten una rutina en Skillion', button: 'Descargar gratis',
    copied: 'Enlace copiado. Abre Skillion y toca Pegar.', other: 'Abre este enlace desde el móvil:',
  },
  en: {
    by: (n) => `${n}’s routine`, ours: 'A Skillion routine', someone: 'A routine shared with you',
    desc: 'Add it to your day in Skillion: complete real tasks, earn XP and grow your character.',
    more: (n) => `and ${n} more`, block: 'Block', gone: 'This routine is no longer available',
    outage: 'Someone shared a routine with you on Skillion', button: 'Download free',
    copied: 'Link copied. Open Skillion and tap Paste.', other: 'Open this link on your phone:',
  },
  pt: {
    by: (n) => `A rotina de ${n}`, ours: 'Uma rotina do Skillion', someone: 'Compartilharam uma rotina com você',
    desc: 'Adicione ao seu dia no Skillion: cumpra tarefas reais, ganhe XP e faça seu personagem crescer.',
    more: (n) => `e mais ${n}`, block: 'Bloco', gone: 'Esta rotina não está mais disponível',
    outage: 'Compartilharam uma rotina com você no Skillion', button: 'Baixar grátis',
    copied: 'Link copiado. Abra o Skillion e toque em Colar.', other: 'Abra este link no celular:',
  },
  fr: {
    by: (n) => `La routine de ${n}`, ours: 'Une routine Skillion', someone: 'Une routine partagée avec toi',
    desc: 'Ajoute-la à ta journée dans Skillion : accomplis de vraies tâches, gagne de l’XP et fais grandir ton personnage.',
    more: (n) => `et ${n} de plus`, block: 'Bloc', gone: 'Cette routine n’est plus disponible',
    outage: 'On partage une routine avec toi sur Skillion', button: 'Télécharger gratuitement',
    copied: 'Lien copié. Ouvre Skillion et touche Coller.', other: 'Ouvre ce lien sur ton téléphone :',
  },
  de: {
    by: (n) => `Die Routine von ${n}`, ours: 'Eine Routine von Skillion', someone: 'Eine Routine für dich',
    desc: 'Füge sie in Skillion zu deinem Tag hinzu: Erledige echte Aufgaben, sammle XP und lass deine Figur wachsen.',
    more: (n) => `und ${n} weitere`, block: 'Block', gone: 'Diese Routine ist nicht mehr verfügbar',
    outage: 'Jemand teilt eine Routine auf Skillion mit dir', button: 'Kostenlos laden',
    copied: 'Link kopiert. Öffne Skillion und tippe auf Einsetzen.', other: 'Öffne diesen Link auf deinem Handy:',
  },
  it: {
    by: (n) => `La routine di ${n}`, ours: 'Una routine di Skillion', someone: 'Una routine condivisa con te',
    desc: 'Aggiungila alla tua giornata in Skillion: completa attività reali, guadagna XP e fai crescere il tuo personaggio.',
    more: (n) => `e altri ${n}`, block: 'Blocco', gone: 'Questa routine non è più disponibile',
    outage: 'Qualcuno condivide con te una routine su Skillion', button: 'Scarica gratis',
    copied: 'Link copiato. Apri Skillion e tocca Incolla.', other: 'Apri questo link dal telefono:',
  },
  ru: {
    by: (n) => `Распорядок от ${n}`, ours: 'Распорядок от Skillion', someone: 'С тобой поделились распорядком',
    desc: 'Добавь его в свой день в Skillion: выполняй реальные задачи, получай XP и развивай персонажа.',
    more: (n) => `и ещё ${n}`, block: 'Блок', gone: 'Этот распорядок больше недоступен',
    outage: 'С тобой поделились распорядком в Skillion', button: 'Скачать бесплатно',
    copied: 'Ссылка скопирована. Открой Skillion и нажми «Вставить».', other: 'Открой эту ссылку на телефоне:',
  },
  uk: {
    by: (n) => `Розпорядок від ${n}`, ours: 'Розпорядок від Skillion', someone: 'З тобою поділилися розпорядком',
    desc: 'Додай його у свій день у Skillion: виконуй реальні завдання, отримуй XP і розвивай персонажа.',
    more: (n) => `і ще ${n}`, block: 'Блок', gone: 'Цей розпорядок більше недоступний',
    outage: 'З тобою поділилися розпорядком у Skillion', button: 'Завантажити безкоштовно',
    copied: 'Посилання скопійовано. Відкрий Skillion і натисни «Вставити».', other: 'Відкрий це посилання на телефоні:',
  },
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const json = (v) => JSON.stringify(v).replace(/</g, '\\u003c')

/** `known: false` only when the server says the link is dead; an outage is not an answer. */
async function lookUp(code, lang) {
  try {
    const res = await fetch(`${API}/routine?code=${encodeURIComponent(code)}&lang=${lang}`,
      { signal: AbortSignal.timeout(3000) })
    if (res.status === 404) return { known: false }
    const shared = res.ok ? await res.json() : null
    return shared?.routine?.name ? { known: true, shared } : { known: true }
  } catch {
    return { known: true }
  }
}

function icon(raw) {
  const file = ICON.exec(raw ?? '')?.[1]
  if (file) return `<img src="/creators/icons/${file}" alt="" onerror="this.replaceWith('⭐')">`
  return esc(raw && !String(raw).includes('/') ? raw : '⭐')
}

const clock = (minute) =>
  `${String(Math.floor((minute % DAY) / 60)).padStart(2, '0')}:${String(minute % 60).padStart(2, '0')}`

function card(routine, t) {
  const tasks = Array.isArray(routine.tasks) ? routine.tasks : []
  const blocks = [...(Array.isArray(routine.blocks) ? routine.blocks : [])].sort((a, b) => a.start_minute - b.start_minute)
  // Six and «two more» rather than seven and «one more».
  const shown = blocks.slice(0, blocks.length > SHOWN ? SHOWN - 1 : SHOWN)
  const rows = shown.map((b) => {
    const task = Number.isInteger(b.task) ? tasks[b.task] : null
    const color = /^#[0-9a-f]{6}$/i.test(b.color ?? '') ? b.color : '#75accd'
    return `<li style="--c:${color}"><time>${clock(b.start_minute)}</time><i>${icon(task?.icon || b.icon)}</i>` +
      `<span>${esc(b.title || task?.title || t.block)}</span></li>`
  })
  const rest = blocks.length - shown.length
  return `<ul class="day">${rows.join('')}${rest ? `<li class="rest">${esc(t.more(rest))}</li>` : ''}</ul>`
}

export default async function handler(req, res) {
  const raw = String(req.query.code ?? '')
  if (raw.length > 63 || !CODE.test(raw)) {
    res.writeHead(302, { Location: '/' })
    return res.end()
  }
  const code = raw.includes('-') ? raw.toLowerCase() : raw.toUpperCase()
  const lang = pickLang(req.headers['accept-language'], Object.keys(T))
  const t = T[lang]
  const { known, shared } = await lookUp(code, lang)
  const by = shared && (shared.source === 'library' ? t.ours : shared.sharer_name ? t.by(shared.sharer_name) : t.someone)
  const title = shared ? shared.routine.name : known ? t.outage : t.gone
  const url = `${SITE}/r/${code}`
  const play = known ? `${PLAY}&referrer=${encodeURIComponent(`routine=${code}`)}` : PLAY

  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  // Short: the person can stop sharing it.
  res.setHeader('Cache-Control', shared ? 'public, s-maxage=60, max-age=0' : 'no-store')
  res.setHeader('Vary', 'Accept-Language')
  res.end(`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="robots" content="noindex">
<meta name="theme-color" content="#05121f">
<meta name="description" content="${esc(t.desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Skillion">
<meta property="og:title" content="${esc(by ? `${title} · ${by}` : title)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og/skillion.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon.png">
<style>
  @font-face { font-family: Poppins; font-weight: 400; font-display: swap; src: url(/fonts/Poppins-Regular.woff2) format('woff2'); }
  @font-face { font-family: Poppins; font-weight: 600; font-display: swap; src: url(/fonts/Poppins-SemiBold.woff2) format('woff2'); }
  @font-face { font-family: Poppins; font-weight: 700; font-display: swap; src: url(/fonts/Poppins-Bold.woff2) format('woff2'); }
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body { margin: 0; background: #05121f; color: #fff; font: 400 16px/1.45 Poppins, system-ui, sans-serif; }
  main { max-width: 440px; min-height: 100vh; min-height: 100svh; margin: 0 auto; display: flex; flex-direction: column;
         padding: max(20px, env(safe-area-inset-top)) 24px max(24px, env(safe-area-inset-bottom)); }
  .brand { display: flex; align-items: center; justify-content: center; gap: 9px; font-weight: 700; font-size: 17px; margin-bottom: 26px; }
  .brand img { border-radius: 8px; }
  .by { color: #ffd45e; font-weight: 600; font-size: 14px; margin: 0 0 4px; overflow-wrap: anywhere; }
  h1 { font-weight: 700; font-size: 29px; line-height: 1.14; letter-spacing: -.01em; margin: 0; text-wrap: balance; overflow-wrap: anywhere; }
  .day { list-style: none; margin: 20px 0 0; padding: 0; display: grid; gap: 8px; }
  .day li { display: grid; grid-template-columns: 48px 26px 1fr; gap: 10px; align-items: center; background: #0b1528;
            border-left: 4px solid var(--c); border-radius: 12px; padding: 11px 14px 11px 12px; }
  .day time { font-weight: 600; font-size: 13.5px; color: #c3cede; font-variant-numeric: tabular-nums; }
  .day i { font-style: normal; font-size: 20px; line-height: 26px; text-align: center; overflow: hidden; height: 26px; }
  .day img { width: 26px; height: 26px; object-fit: contain; image-rendering: pixelated; display: block; }
  .day span { font-weight: 600; font-size: 15px; line-height: 1.3; overflow: hidden; overflow-wrap: anywhere; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
  .day .rest { display: block; background: none; border: 0; padding: 2px 0 0; color: #c3cede; font-size: 14px; text-align: center; }
  .desc { color: #c3cede; font-size: 15px; margin: 18px 0 24px; text-wrap: pretty; }
  .end { margin-top: auto; text-align: center; }
  .go { display: block; background: #6ac274; border-bottom: 4px solid #37693d; color: #05121f; font-weight: 700; font-size: 17px;
        border-radius: 30px; padding: 16px; text-decoration: none; }
  .go:active { translate: 0 2px; border-bottom-width: 2px; }
  .go:focus-visible, .stores a:focus-visible { outline: 3px solid #ffd45e; outline-offset: 3px; }
  .note { font-size: 14px; margin: 12px 0 0; }
  .url { font-weight: 600; font-size: 17px; margin: 4px 0 12px; overflow-wrap: anywhere; }
  .stores a { color: #ffd45e; margin: 0 8px; }
  [hidden] { display: none !important; }
</style>
</head>
<body>
<main>
  <div class="brand"><img src="/logo-512.png" alt="" width="28" height="28">Skillion</div>
  ${by ? `<p class="by">${esc(by)}</p>` : ''}
  <h1>${esc(title)}</h1>
  ${shared ? card(shared.routine, t) : ''}
  <p class="desc">${esc(t.desc)}</p>
  <div class="end">
    <a class="go" id="go" href="${APP_STORE}">${esc(t.button)}</a>
    <p class="note" id="copied" role="status" hidden>${esc(t.copied)}</p>
    <div id="other" hidden>
      <p class="note">${esc(t.other)}</p>
      <div class="url">skillion.app/r/${esc(code)}</div>
      <div class="stores"><a href="${APP_STORE}">App Store</a><a href="${esc(play)}">Google Play</a></div>
    </div>
  </div>
</main>
<script>
(function () {
  var known = ${known}, code = ${json(code)}, url = ${json(url)}, store = ${json(APP_STORE)};
  var ua = navigator.userAgent;
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var android = /Android/.test(ua);
  if (known) try {
    fetch(${json(`${API}/visit`)}, {
      method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: code, platform: ios ? 'ios' : android ? 'android' : 'other', lang: navigator.language })
    }).catch(function () {});
  } catch (e) {}
  var go = document.getElementById('go');
  if (android) {
    go.href = ${json(play)};
  } else if (ios) {
    if (known) go.addEventListener('click', function (ev) {
      ev.preventDefault();
      var leave = function () { location.href = store; };
      var copied = function () { document.getElementById('copied').hidden = false; setTimeout(leave, 700); };
      var byHand = function () {
        var box = document.createElement('textarea');
        box.value = url; box.readOnly = true; box.style.cssText = 'position:fixed;top:0;opacity:0';
        document.body.appendChild(box); box.select(); box.setSelectionRange(0, url.length);
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) {}
        box.remove();
        ok ? copied() : leave();
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(copied, byHand);
      else byHand();
    });
  } else {
    go.hidden = true;
    document.getElementById('other').hidden = false;
  }
})();
</script>
</body>
</html>`)
}
