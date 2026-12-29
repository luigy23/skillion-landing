// /c/<slug>: el enlace de un creador (SCRUM-897). Contrato: docs/creadores/README.md del repo skillapp.
//
// Cuenta la visita y, al tocar el botón, abre la tienda con la marca del creador: en Android por el referrer de Play
// (creator%3D<slug>) y en iPhone copiando el enlace, que la app recupera con el «Pegar» de iOS. Si el creador no
// existe o Studio no responde sale la misma página sin nada suyo, y el enlace sigue llevando la marca.
import { pickLang } from './pact-link.js'

const STUDIO = 'https://studio.skillion.app/creators'
const SITE = 'https://skillion.app'
const APP_STORE = 'https://apps.apple.com/app/skillion-gamify-your-life/id6752905262'
const PLAY = 'https://play.google.com/store/apps/details?id=app.skillion'
const SLUG = /^[a-z0-9][a-z0-9_-]{1,29}$/
const ICON = /^assets\/images\/icons\/([a-z0-9_]+\.png)$/

const T = {
  es: {
    title: (n) => `Sube de nivel como ${n}`, generic: 'Sube de nivel en la vida real',
    desc: 'Cumple tareas reales, gana XP y haz crecer a tu personaje.', level: 'NIVEL', short: 'Nv.',
    done: 'tareas completadas', offer: (n) => `en Premium anual por venir de ${n}`, button: 'Descargar gratis',
    ad: (n) => `Publicidad: ${n} recibe una comisión si te suscribes.`,
    copied: 'Enlace copiado. Abre Skillion y toca Pegar.', other: 'Abre este enlace desde el móvil:',
  },
  en: {
    title: (n) => `Level up like ${n}`, generic: 'Level up in real life',
    desc: 'Complete real tasks, earn XP and grow your character.', level: 'LEVEL', short: 'Lv.',
    done: 'tasks completed', offer: (n) => `on yearly Premium, thanks to ${n}`, button: 'Download free',
    ad: (n) => `Ad: ${n} earns a commission if you subscribe.`,
    copied: 'Link copied. Open Skillion and tap Paste.', other: 'Open this link on your phone:',
  },
  pt: {
    title: (n) => `Suba de nível como ${n}`, generic: 'Suba de nível na vida real',
    desc: 'Cumpra tarefas reais, ganhe XP e faça seu personagem crescer.', level: 'NÍVEL', short: 'Nv.',
    done: 'tarefas concluídas', offer: (n) => `no Premium anual por vir de ${n}`, button: 'Baixar grátis',
    ad: (n) => `Publicidade: ${n} recebe uma comissão se você assinar.`,
    copied: 'Link copiado. Abra o Skillion e toque em Colar.', other: 'Abra este link no celular:',
  },
  fr: {
    title: (n) => `Monte de niveau comme ${n}`, generic: 'Monte de niveau dans la vraie vie',
    desc: 'Accomplis de vraies tâches, gagne de l’XP et fais grandir ton personnage.', level: 'NIVEAU', short: 'Niv.',
    done: 'tâches accomplies', offer: (n) => `sur Premium annuel grâce à ${n}`, button: 'Télécharger gratuitement',
    ad: (n) => `Publicité : ${n} touche une commission si tu t’abonnes.`,
    copied: 'Lien copié. Ouvre Skillion et touche Coller.', other: 'Ouvre ce lien sur ton téléphone :',
  },
  de: {
    title: (n) => `Steig auf wie ${n}`, generic: 'Steig im echten Leben auf',
    desc: 'Erledige echte Aufgaben, sammle XP und lass deine Figur wachsen.', level: 'LEVEL', short: 'Lv.',
    done: 'erledigte Aufgaben', offer: (n) => `auf Premium jährlich dank ${n}`, button: 'Kostenlos laden',
    ad: (n) => `Werbung: ${n} erhält eine Provision, wenn du ein Abo abschließt.`,
    copied: 'Link kopiert. Öffne Skillion und tippe auf Einsetzen.', other: 'Öffne diesen Link auf deinem Handy:',
  },
  it: {
    title: (n) => `Sali di livello come ${n}`, generic: 'Sali di livello nella vita reale',
    desc: 'Completa attività reali, guadagna XP e fai crescere il tuo personaggio.', level: 'LIVELLO', short: 'Liv.',
    done: 'attività completate', offer: (n) => `su Premium annuale grazie a ${n}`, button: 'Scarica gratis',
    ad: (n) => `Pubblicità: ${n} riceve una commissione se ti abboni.`,
    copied: 'Link copiato. Apri Skillion e tocca Incolla.', other: 'Apri questo link dal telefono:',
  },
  ru: {
    title: (n) => `Прокачивайся, как ${n}`, generic: 'Прокачивайся в реальной жизни',
    desc: 'Выполняй реальные задачи, получай XP и развивай своего персонажа.', level: 'УРОВЕНЬ', short: 'Ур.',
    done: 'выполненных задач', offer: (n) => `на годовой Premium от ${n}`, button: 'Скачать бесплатно',
    ad: (n) => `Реклама: ${n} получит комиссию, если ты оформишь подписку.`,
    copied: 'Ссылка скопирована. Открой Skillion и нажми «Вставить».', other: 'Открой эту ссылку на телефоне:',
  },
  uk: {
    title: (n) => `Прокачуйся, як ${n}`, generic: 'Прокачуйся в реальному житті',
    desc: 'Виконуй реальні завдання, отримуй XP і розвивай свого персонажа.', level: 'РІВЕНЬ', short: 'Рів.',
    done: 'виконаних завдань', offer: (n) => `на річний Premium від ${n}`, button: 'Завантажити безкоштовно',
    ad: (n) => `Реклама: ${n} отримає комісію, якщо ти оформиш підписку.`,
    copied: 'Посилання скопійовано. Відкрий Skillion і натисни «Вставити».', other: 'Відкрий це посилання на телефоні:',
  },
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const json = (v) => JSON.stringify(v).replace(/</g, '\\u003c')

/** `known: false` only when Studio says there is no such creator; an outage is not an answer. */
async function lookUp(slug) {
  try {
    const res = await fetch(`${STUDIO}/public/${slug}`, { signal: AbortSignal.timeout(3000) })
    if (res.status === 404) return { known: false }
    const { creator, offer, ad } = res.ok ? await res.json() : {}
    return creator?.name ? { known: true, creator, offer: offer === true, ad: ad !== false } : { known: true, outage: true }
  } catch {
    return { known: true, outage: true }
  }
}

function icon(raw) {
  const file = ICON.exec(raw ?? '')?.[1]
  if (file) return `<img src="/creators/icons/${file}" alt="">`
  const emoji = raw && !String(raw).includes('/') ? raw : '⭐'
  return `<span class="emoji">${esc(emoji)}</span>`
}

const tag = (word, level, wrap) => (Number.isInteger(level) && level > 0 ? wrap(`${word} ${level}`) : '')

function card(creator, t) {
  const photo = String(creator.avatarUrl ?? '').startsWith('https://') ? creator.avatarUrl : null
  const skills = (Array.isArray(creator.skills) ? creator.skills : []).filter((s) => s?.name).slice(0, 3)
  const mage = '<div class="face"><i class="mage"></i></div>'
  return `<div class="card"><div>
      ${photo ? `<img class="face" src="${esc(photo)}" alt="" width="200" height="172" onerror="this.outerHTML=${esc(JSON.stringify(mage))}">` : mage}
      <div class="who">
        <div class="top"><b>${esc(creator.name)}</b>${tag(t.level, creator.level, (x) => `<span>${x}</span>`)}</div>
        ${skills.map((s) => `<div class="skill">${icon(s.icon)}<span>${esc(s.name)}</span>${tag(t.short, s.level, (x) => `<em>${x}</em>`)}</div>`).join('')}
      </div>
    </div></div>`
}

export default async function handler(req, res) {
  const slug = String(req.query.slug ?? '').toLowerCase()
  if (!SLUG.test(slug)) {
    res.writeHead(302, { Location: '/' })
    return res.end()
  }
  const lang = pickLang(req.headers['accept-language'], Object.keys(T))
  const t = T[lang]
  const { known, creator, offer, ad, outage } = await lookUp(slug)
  const title = creator ? t.title(creator.name) : t.generic
  const url = `${SITE}/c/${slug}/`
  const play = known ? `${PLAY}&referrer=${encodeURIComponent(`creator=${slug}`)}` : PLAY

  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  res.setHeader('Cache-Control', outage ? 'no-store' : 'public, s-maxage=300, max-age=0')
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
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og/skillion.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon.png">
<link rel="preload" as="image" href="/creators/stage.webp">
<style>
  @font-face { font-family: Poppins; font-weight: 400; font-display: swap; src: url(/fonts/Poppins-Regular.woff2) format('woff2'); }
  @font-face { font-family: Poppins; font-weight: 600; font-display: swap; src: url(/fonts/Poppins-SemiBold.woff2) format('woff2'); }
  @font-face { font-family: Poppins; font-weight: 700; font-display: swap; src: url(/fonts/Poppins-Bold.woff2) format('woff2'); }
  @font-face { font-family: Pixel; font-display: swap; src: url(/fonts/PressStart2P-Regular.woff2) format('woff2'); }
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body { margin: 0; background: #05121f; color: #fff; font: 400 16px/1.45 Poppins, system-ui, sans-serif; text-align: center; }
  main { max-width: 440px; min-height: 100vh; min-height: 100svh; margin: 0 auto; display: flex; flex-direction: column;
         position: relative; overflow: hidden; }
  .scene { position: relative; flex: none; display: flex; flex-direction: column; align-items: center; padding: max(20px, env(safe-area-inset-top)) 24px 26px; }
  .scene::before { content: ""; position: absolute; inset: 0; background: url(/creators/stage.webp) center 100% / auto 118%;
         image-rendering: pixelated; -webkit-mask: linear-gradient(#000 72%, #0000); mask: linear-gradient(#000 72%, #0000); }
  .scene > * { position: relative; }
  .brand { display: flex; align-items: center; gap: 9px; font-weight: 700; font-size: 17px; margin-bottom: 22px; }
  .brand img { border-radius: 8px; }
  .card { width: 244px; border-radius: 22px; padding: 4px; rotate: -3deg;
         background: linear-gradient(150deg, #fff1b8, #ffc93d 30%, #a8650b 65%, #ffd45e);
         box-shadow: 0 22px 50px #000a, 0 0 60px #ffc93d40; }
  .card > div { border-radius: 18px; overflow: hidden; background: radial-gradient(circle at 50% 30%, #3c62b8, #182551 55%, #0c1230); }
  .face { display: block; width: 200px; height: 172px; margin: 2px auto 0; padding-top: 8px; object-fit: cover; object-position: top; image-rendering: pixelated; }
  .mage { display: block; width: 136px; height: 136px; margin: 28px auto 0; background: url(/creators/mage.png) 0 0 / 200% 100%; image-rendering: pixelated; }
  .scene > .mage { margin: 60px auto 40px; }
  .who { background: #0a1026; padding: 10px 14px 13px; text-align: left; position: relative; }
  .top { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
  .top b { font-weight: 700; font-size: 19px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .top span { font: 9px Pixel; color: #ffd45e; white-space: nowrap; }
  .skill { display: grid; grid-template-columns: 20px 1fr auto; gap: 8px; align-items: center; font-size: 12px; font-weight: 600; margin-top: 6px; }
  .skill img { width: 20px; height: 20px; object-fit: contain; image-rendering: pixelated; }
  .skill span:not(.emoji) { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .skill em { font-style: normal; color: #5ace68; }
  .emoji { font-size: 15px; line-height: 20px; }
  .body { flex: 1; display: flex; flex-direction: column; padding: 0 24px max(24px, env(safe-area-inset-bottom)); }
  h1 { font-weight: 700; font-size: 29px; line-height: 1.14; letter-spacing: -.01em; margin: 0; text-wrap: balance; overflow-wrap: anywhere; }
  .desc { color: #c3cede; font-size: 15px; margin: 10px auto 0; max-width: 31ch; text-wrap: balance; }
  .laurels { display: flex; justify-content: center; align-items: center; gap: 8px; margin: 18px 0 22px; font-size: 12.5px; line-height: 1.3; color: #d1d8e4; }
  .laurels b { display: block; font-size: 19px; color: #fff; }
  .laurels img:last-child { transform: scaleX(-1); }
  .end { margin-top: auto; }
  .offer { display: flex; align-items: center; justify-content: center; gap: 9px; font-size: 13.5px; font-weight: 600; margin: 0 0 12px; text-align: left; }
  .offer b { font: 11px Pixel; background: #ffd45e; color: #3a2300; border-radius: 7px; padding: 7px 8px 6px; white-space: nowrap; }
  .go { display: block; background: #6ac274; border-bottom: 4px solid #37693d; color: #05121f; font-weight: 700; font-size: 17px;
         border-radius: 30px; padding: 16px; text-decoration: none; }
  .go:active { translate: 0 2px; border-bottom-width: 2px; }
  .go:focus-visible, .stores a:focus-visible { outline: 3px solid #ffd45e; outline-offset: 3px; }
  .note { font-size: 14px; margin: 12px 0 0; }
  .url { font-weight: 600; font-size: 17px; margin: 4px 0 12px; overflow-wrap: anywhere; }
  .stores a { color: #ffd45e; margin: 0 8px; }
  .ad { font-size: 11px; color: #8f9bb0; margin: 12px 0 0; }
  [hidden] { display: none !important; }
  @media (prefers-reduced-motion: no-preference) {
    .card { animation: in .5s both, float 4.5s ease-in-out .6s infinite; }
    .mage { animation: idle 1.1s steps(2) infinite; }
    @keyframes in { from { opacity: 0; transform: translateY(22px); } }
    @keyframes float { 50% { translate: 0 -6px; } }
    @keyframes idle { to { background-position-x: -200%; } }
  }
</style>
</head>
<body>
<main>
  <div class="scene">
    <div class="brand"><img src="/logo-512.png" alt="" width="28" height="28">Skillion</div>
    ${creator ? card(creator, t) : '<i class="mage"></i>'}
  </div>
  <div class="body">
    <h1>${esc(title)}</h1>
    <p class="desc">${esc(t.desc)}</p>
    <div class="laurels"><img src="/creators/laurel.svg" alt="" width="18" height="40"><span><b>+650.000</b>${esc(t.done)}</span><img src="/creators/laurel.svg" alt="" width="18" height="40"></div>
    <div class="end">
      ${offer ? `<div class="offer"><b>-10%</b><span>${esc(t.offer(creator.name))}</span></div>` : ''}
      <a class="go" id="go" href="${APP_STORE}">${esc(t.button)}</a>
      <p class="note" id="copied" role="status" hidden>${esc(t.copied)}</p>
      <div id="other" hidden>
        <p class="note">${esc(t.other)}</p>
        <div class="url">skillion.app/c/${slug}</div>
        <div class="stores"><a href="${APP_STORE}">App Store</a><a href="${esc(play)}">Google Play</a></div>
      </div>
      ${ad ? `<p class="ad">${esc(t.ad(creator.name))}</p>` : ''}
    </div>
  </div>
</main>
<script>
(function () {
  var known = ${known}, slug = ${json(slug)}, url = ${json(url)}, store = ${json(APP_STORE)};
  var ua = navigator.userAgent;
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var android = /Android/.test(ua);
  // As plain text: with a JSON content type the browser would ask Studio first.
  if (known) try {
    navigator.sendBeacon(${json(`${STUDIO}/visit`)}, JSON.stringify({ slug: slug, platform: ios ? 'ios' : android ? 'android' : 'other' }));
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
