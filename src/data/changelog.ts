// ============================================================================
// CHANGELOG / NOVEDADES — single source of truth
// ----------------------------------------------------------------------------
// HOW TO ADD A NEW RELEASE:
//   1. Copy one of the objects inside `changelog` below.
//   2. Paste it at the TOP of the array (newest first) and edit the fields.
//   3. Set `highlight: true` on the newest one (and remove it from the old one)
//      so it shows the "LATEST / ULTIMA" glow badge.
//   4. Each entry has a `tag`: 'feature' (NUEVO), 'fix' (ARREGLADO) or
//      'improvement' (MEJORADO). It only controls the color of the chip.
//
// Every text field is bilingual: { en, es }. The page renders the right one.
// ============================================================================

export type ChangelogTag = 'feature' | 'fix' | 'improvement';

export interface Localized {
  en: string;
  es: string;
}

export interface ChangelogEntry {
  /** Emoji shown in the pixel box. */
  icon: string;
  tag: ChangelogTag;
  title: Localized;
  description: Localized;
}

export interface ChangelogRelease {
  /** Semantic version, shown as a level badge (e.g. "2.6.8"). */
  version: string;
  /** ISO date "YYYY-MM-DD". */
  date: string;
  /** Highlights the release with the "LATEST / ULTIMA" glow badge. */
  highlight?: boolean;
  /** Optional release codename, shown next to the version. */
  codename?: Localized;
  /** Look of the app's what's-new modal for this release, when it isn't the
   *  default one. Each mirrors the ChangelogSkin of the same name in skillapp. */
  skin?: 'halloween' | 'christmas' | 'newYear';
  entries: ChangelogEntry[];
}

export const changelog: ChangelogRelease[] = [
  {
    version: '3.4.0',
    date: '2026-12-28',
    highlight: true,
    skin: 'newYear',
    codename: {
      en: 'New Year',
      es: 'Año Nuevo',
    },
    entries: [
      {
        icon: '🎆',
        tag: 'feature',
        title: {
          en: 'New Year outfits',
          es: 'Ropa de Año Nuevo',
        },
        description: {
          en: 'Tuxedo, sequins, 2027 glasses and sparklers. In the Store until January 10, and whatever you buy is yours to keep.',
          es: 'Esmoquin, lentejuelas, gafas 2027 y bengalas. En la tienda hasta el 10 de enero, y lo que compres se queda contigo.',
        },
      },
      {
        icon: '🧙',
        tag: 'feature',
        title: {
          en: 'Your 2026 in Skillion',
          es: 'Tu 2026 en Skillion',
        },
        description: {
          en: 'Your tasks, your best streak and your power hour, ready to show off. Find it in Tasks until January 15.',
          es: 'Tus tareas, tu mejor racha y tu hora de poder, listos para presumir. Lo tienes en Tareas hasta el 15 de enero.',
        },
      },
      {
        icon: '📅',
        tag: 'feature',
        title: {
          en: 'Repeat every few days',
          es: 'Repite cada varios días',
        },
        description: {
          en: 'Every 3 days, every 2 weeks, every month… You pick the number, and its days off don’t count against you.',
          es: 'Cada 3 días, cada 2 semanas, cada mes… Tú pones el número, y los días que no toca no te cuentan.',
        },
      },
      {
        icon: '🔎',
        tag: 'feature',
        title: {
          en: 'Search your tasks',
          es: 'Busca entre tus tareas',
        },
        description: {
          en: 'More than 20 tasks? Tap the magnifying glass and type. It finds archived ones too, and in Pacts it searches by person.',
          es: '¿Más de 20 tareas? Toca la lupa y escribe. También encuentra las archivadas, y en Pactos busca por persona.',
        },
      },
      {
        icon: '⭐',
        tag: 'fix',
        title: {
          en: 'Your XP is safe',
          es: 'Tu XP, a salvo',
        },
        description: {
          en: 'Signing in on a new phone could take XP away. Not anymore: it arrives just as you left it.',
          es: 'Entrar con tu cuenta en un teléfono nuevo te podía quitar XP. Ya no: llega como la dejaste.',
        },
      },
    ],
  },
  {
    version: '3.3.0',
    date: '2026-12-23',
    skin: 'christmas',
    codename: {
      en: 'Christmas',
      es: 'Navidad',
    },
    entries: [
      {
        icon: '🎄',
        tag: 'feature',
        title: {
          en: 'Christmas theme',
          es: 'Tema de Navidad',
        },
        description: {
          en: 'Snow, lights and ornaments all over the app; shake your phone and it snows harder. With Premium or its free trial, claim it until January 6 and it’s yours forever.',
          es: 'Nieve, luces y adornos por toda la app; agita el teléfono y nieva más. Con Premium o en la prueba gratis, reclámalo hasta el 6 de enero y es tuyo para siempre.',
        },
      },
      {
        icon: '🎅',
        tag: 'feature',
        title: {
          en: 'Christmas clothes',
          es: 'Ropa de Navidad',
        },
        description: {
          en: 'Your avatar as Santa, a reindeer or an elf. In the Store until January 6, and whatever you buy is yours to keep.',
          es: 'Tu avatar de Papá Noel, de reno o de elfo. En la tienda hasta el 6 de enero, y lo que compres se queda contigo.',
        },
      },
      {
        icon: '🔥',
        tag: 'feature',
        title: {
          en: 'Streak rewards',
          es: 'Recompensas por racha',
        },
        description: {
          en: 'Put a lock on your treat: pick the skill and the days, and only your streak opens it.',
          es: 'Ponle un candado a tu capricho: eliges la habilidad y los días, y solo tu racha lo abre.',
        },
      },
      {
        icon: '⭐',
        tag: 'feature',
        title: {
          en: 'Secret achievements',
          es: 'Logros secretos',
        },
        description: {
          en: 'There are five in hiding, and we won’t say how to earn them. Check your profile: you may already have one.',
          es: 'Hay cinco escondidos y no te decimos cómo se ganan. Mira tu perfil: puede que ya tengas uno.',
        },
      },
      {
        icon: '📅',
        tag: 'fix',
        title: {
          en: 'Tasks on their day',
          es: 'Tareas en su día',
        },
        description: {
          en: 'If it’s due Monday, Wednesday and Friday, you only see it on those days. And “Skip” on an overdue one no longer takes away today’s.',
          es: 'Si toca lunes, miércoles y viernes, solo la ves esos días. Y «Skipear» una vencida ya no te quita la de hoy.',
        },
      },
    ],
  },
  {
    version: '3.2.0',
    date: '2026-12-07',
    entries: [
      {
        icon: '⚔️',
        tag: 'feature',
        title: {
          en: 'Boss fight',
          es: 'Pelea contra un jefe',
        },
        description: {
          en: 'Pick a boss, like the Couch King or the Endless Feed, and the habit that beats it. Every check-in hits it; miss your time and it attacks and you lose a life. Defeat it to win its pet and coins: your pets live in Achievements.',
          es: 'Elige un jefe, como el Rey del Sofá o el Feed sin Fin, y el hábito que lo vence. Cada check-in le pega; si no lo haces a tiempo, te ataca y pierdes una vida. Derrótalo y gana su mascota y monedas: tus mascotas quedan en Logros.',
        },
      },
      {
        icon: '📸',
        tag: 'improvement',
        title: {
          en: 'More in pacts',
          es: 'Más en los pactos',
        },
        description: {
          en: 'Dual photo in the check-in, with both cameras. Tap someone in the pact to see their profile. And in Survival, pick «N times every X weeks or months».',
          es: 'Foto doble en el check-in, con las dos cámaras. Toca a alguien del pacto para ver su perfil. Y en Supervivencia, elige «N veces cada X semanas o meses».',
        },
      },
      {
        icon: '↕️',
        tag: 'feature',
        title: {
          en: 'Sort your tasks',
          es: 'Ordena tus tareas',
        },
        description: {
          en: 'With the ⇅ button next to the filters, sort the list by due date, difficulty or energy.',
          es: 'Con el botón ⇅ junto a los filtros, ordena la lista por fecha límite, dificultad o energía.',
        },
      },
      {
        icon: '⏰',
        tag: 'feature',
        title: {
          en: 'A reminder for every time',
          es: 'Un recordatorio para cada vez',
        },
        description: {
          en: 'On a habit you do several times a day, pick a time for each one in Reminder. Each alert goes quiet once that time is done.',
          es: 'En un hábito de varias veces al día, elige en Recordatorio una hora para cada vez. Cada aviso se calla cuando esa vez ya está hecha.',
        },
      },
    ],
  },
  {
    version: '3.1.0',
    date: '2026-11-27',
    entries: [
      {
        icon: '📋',
        tag: 'feature',
        title: {
          en: 'Tasks, redesigned',
          es: 'Tareas con nuevo diseño',
        },
        description: {
          en: 'At the top, your avatar with level, health and energy, which folds away as you scroll. Clearer cards and today’s pacts first in the list, so you can check in without leaving. Swipe a task to archive, edit or delete it.',
          es: 'Arriba, tu avatar con nivel, vida y energía, que se recoge al bajar. Tarjetas más claras y tus pactos de hoy al principio de la lista, para hacer el check-in sin salir. Desliza una tarea para archivarla, editarla o borrarla.',
        },
      },
      {
        icon: '↩️',
        tag: 'feature',
        title: {
          en: 'Undo right away',
          es: 'Deshaz al momento',
        },
        description: {
          en: 'When you complete a task, «Undo» shows for a few seconds. On a weekly goal or an unlimited task, press and hold the box to take back the latest one.',
          es: 'Al completar una tarea aparece «Deshacer» unos segundos. En una meta semanal o una tarea sin límite, mantén pulsada la casilla para quitar la última.',
        },
      },
      {
        icon: '📅',
        tag: 'improvement',
        title: {
          en: 'Weekly goals, day by day',
          es: 'Metas semanales, día a día',
        },
        description: {
          en: '«3 times per week» counts once a day and the task returns tomorrow. Did it twice today? Tap its box again.',
          es: '«3 veces por semana» cuenta una vez al día y la tarea vuelve mañana. ¿La hiciste dos veces hoy? Toca su casilla otra vez.',
        },
      },
      {
        icon: '🔥',
        tag: 'fix',
        title: {
          en: 'Fairer streaks',
          es: 'Rachas más justas',
        },
        description: {
          en: 'Days a task isn’t due no longer break its streak: a Monday-to-Friday task doesn’t lose it over the weekend.',
          es: 'Los días en que una tarea no toca ya no cortan su racha: una tarea de lunes a viernes no la pierde el fin de semana.',
        },
      },
      {
        icon: '🎁',
        tag: 'feature',
        title: {
          en: 'Redeem a code',
          es: 'Canjear un código',
        },
        description: {
          en: 'Tap the gift in the Store, type a code we give you and get energy, health, XP or items.',
          es: 'Toca el regalo de la tienda, escribe un código que te demos y recibe energía, salud, XP u objetos.',
        },
      },
    ],
  },
  {
    version: '3.0.0',
    date: '2026-11-17',
    entries: [
      {
        icon: '🤝',
        tag: 'feature',
        title: {
          en: 'Pacts in groups and teams',
          es: 'Pactos en grupo y por equipos',
        },
        description: {
          en: 'A pact can now have 3 to 10 people, free for all, or teams of 2 vs 2 and 3 vs 3. The top three make the podium, and we suggest ideas when you set the prize.',
          es: 'Un pacto ya puede ser de 3 a 10 personas, todos contra todos, o por equipos de 2 vs 2 y 3 vs 3. Los tres primeros suben al podio, y al poner el premio te damos ideas.',
        },
      },
      {
        icon: '🏆',
        tag: 'feature',
        title: {
          en: 'Achievements',
          es: 'Logros',
        },
        description: {
          en: 'A new tab on your profile with 15 achievements, like Early Bird or Perfect Week. Each one gives you XP when you unlock it.',
          es: 'Una pestaña nueva en tu perfil con 15 logros, como Madrugador o Semana perfecta. Cada uno te da XP al desbloquearlo.',
        },
      },
      {
        icon: '📅',
        tag: 'feature',
        title: {
          en: 'Your calendar in your day',
          es: 'Tu calendario en tu día',
        },
        description: {
          en: 'In Time Blocking, connect your phone\'s calendar and your events show up next to your routine. If you want, your routine shows up in your calendar app too.',
          es: 'En Time Blocking, conecta el calendario del teléfono y tus eventos aparecen junto a tu rutina. Si quieres, tu rutina también aparece en tu app de calendario.',
        },
      },
      {
        icon: '📊',
        tag: 'improvement',
        title: {
          en: 'Stats, redesigned',
          es: 'Estadísticas renovadas',
        },
        description: {
          en: 'Your profile has new Stats: how much XP you earn and where it comes from, the tasks you complete and your top skills. The Logbook got a new look too.',
          es: 'Tu perfil estrena Estadísticas: cuánta XP ganas y de dónde sale, las tareas que completas y tus mejores habilidades. La Bitácora también cambió de cara.',
        },
      },
      {
        icon: '💪',
        tag: 'improvement',
        title: {
          en: 'Skills, redesigned',
          es: 'Habilidades con nuevo diseño',
        },
        description: {
          en: 'See your skills\' podium and each one\'s activity this week. Press and hold a skill to see its options.',
          es: 'Mira el podio de tus habilidades y la actividad de cada una en la semana. Mantén pulsada una habilidad para ver sus opciones.',
        },
      },
    ],
  },
  {
    version: '2.15.0',
    date: '2026-11-09',
    entries: [
      {
        icon: '🕐',
        tag: 'feature',
        title: {
          en: 'A routine for every day',
          es: 'Una rutina para cada día',
        },
        description: {
          en: 'In Time Blocking, create several routines and paint your week: each day starts with its own. Mark special days and ask the magic to build you a new routine.',
          es: 'En Time Blocking crea varias rutinas y pinta tu semana: cada día arranca solo con la suya. Marca días especiales y pídele a la magia que te arme una rutina nueva.',
        },
      },
    ],
  },
  {
    version: '2.14.0',
    date: '2026-11-04',
    entries: [
      {
        icon: '💪',
        tag: 'feature',
        title: {
          en: 'Skill catalog',
          es: 'Catálogo de habilidades',
        },
        description: {
          en: 'Pick skills from a catalog, each with its own drawing, or create yours with the redesigned sheet.',
          es: 'Elige habilidades de un catálogo, cada una con su dibujo, o crea la tuya con la hoja rediseñada.',
        },
      },
      {
        icon: '⚡',
        tag: 'feature',
        title: {
          en: 'New widgets',
          es: 'Widgets nuevos',
        },
        description: {
          en: 'A stats widget with your level, health, energy and the day, plus redesigned tasks and frequency widgets, on iPhone and Android.',
          es: 'Un widget de estadísticas con tu nivel, salud, energía y el día, y los de tareas y frecuencia rediseñados, en iPhone y Android.',
        },
      },
      {
        icon: '💡',
        tag: 'improvement',
        title: {
          en: 'Every option, explained',
          es: 'Cada opción, explicada',
        },
        description: {
          en: 'Tap the «?» next to each option when creating a task and it tells you what it does.',
          es: 'Toca el «?» de cada opción al crear una tarea y te cuenta qué hace.',
        },
      },
    ],
  },
  {
    version: '2.13.0',
    date: '2026-10-26',
    skin: 'halloween',
    entries: [
      {
        icon: '🕐',
        tag: 'feature',
        title: {
          en: 'Time Blocking widgets',
          es: 'Widgets de Time Blocking',
        },
        description: {
          en: 'See your day without opening the app: what\'s on now, your day as a clock and your agenda. And the pact widget, redesigned on iPhone and Android.',
          es: 'Mira tu día sin abrir la app: lo que toca ahora, tu jornada en reloj y tu agenda. Y el widget de pactos, rediseñado en iPhone y Android.',
        },
      },
      {
        icon: '🔗',
        tag: 'feature',
        title: {
          en: 'Invite to your pact with a link',
          es: 'Invita a tu pacto con un enlace',
        },
        description: {
          en: 'Share the link and your friend lands straight in your pact, even if they don\'t have the app yet.',
          es: 'Comparte el enlace y tu amigo entra directo a tu pacto, aunque todavía no tenga la app.',
        },
      },
      {
        icon: '📸',
        tag: 'improvement',
        title: {
          en: 'Every photo of the pact',
          es: 'Todas las fotos del pacto',
        },
        description: {
          en: 'Each day\'s photos show up in the pact\'s details and results, and you can zoom into each one.',
          es: 'Las fotos de cada día aparecen en los detalles y los resultados del pacto, y puedes hacer zoom en cada una.',
        },
      },
      {
        icon: '⭐',
        tag: 'feature',
        title: {
          en: 'Your Premium benefits',
          es: 'Tus beneficios Premium',
        },
        description: {
          en: 'Tap the badge on your profile to see everything Premium includes.',
          es: 'Toca la insignia de tu perfil para ver todo lo que incluye Premium.',
        },
      },
    ],
  },
  {
    version: '2.12.1',
    date: '2026-10-20',
    entries: [
      {
        icon: '📅',
        tag: 'improvement',
        title: {
          en: 'Relapses on the calendar',
          es: 'Recaídas en el calendario',
        },
        description: {
          en: "A bad habit's relapses now show in red on the task's weekly activity and monthly calendar, with how many there were.",
          es: 'Las recaídas de un mal hábito se ven en rojo en la actividad semanal y en el calendario mensual de la tarea, con cuántas hubo.',
        },
      },
    ],
  },
  {
    version: '2.12.0',
    date: '2026-10-18',
    skin: 'halloween',
    codename: {
      en: 'Halloween',
      es: 'Halloween',
    },
    entries: [
      {
        icon: '🎃',
        tag: 'feature',
        title: {
          en: 'Halloween costumes',
          es: 'Disfraces de Halloween',
        },
        description: {
          en: 'Vampire, mummy, pirate, zombie and elf princess, with capes and movement. In the shop for a limited time.',
          es: 'Vampiro, momia, pirata, zombi y princesa elfa, con capas y movimiento. Por tiempo limitado en la tienda.',
        },
      },
      {
        icon: '🚫',
        tag: 'feature',
        title: {
          en: 'Bad habit',
          es: 'Mal hábito',
        },
        description: {
          en: "Your most requested. When creating a task, give a skill negative XP and «It's a bad habit» appears: every relapse costs you life and every clean day is celebrated.",
          es: 'Lo más pedido. Al crear una tarea, ponle XP negativa a una habilidad y aparece «Es un mal hábito»: cada recaída te quita vida y cada día limpio se celebra.',
        },
      },
      {
        icon: '📅',
        tag: 'improvement',
        title: {
          en: 'Fix past days',
          es: 'Corrige días pasados',
        },
        description: {
          en: "Also highly requested. Tap a day on a task's calendar to complete it, or clear it if you forgot.",
          es: 'También muy pedido. Toca un día en el calendario de una tarea para completarlo o desmarcarlo si se te olvidó.',
        },
      },
      {
        icon: '🤝',
        tag: 'feature',
        title: {
          en: 'Your pact on the home screen',
          es: 'Tu pacto en la pantalla de inicio',
        },
        description: {
          en: "A new widget shows how your pact is going, with your rival's face. Pick which one in Preferences.",
          es: 'Un widget nuevo te enseña cómo va tu pacto, con la cara de tu rival. Elige cuál en Preferencias.',
        },
      },
      {
        icon: '🪙',
        tag: 'improvement',
        title: {
          en: 'Several rewards at once',
          es: 'Varias recompensas de una vez',
        },
        description: {
          en: 'In the shop you can buy and redeem several units of a personal reward in one go.',
          es: 'En la tienda puedes comprar y canjear varias unidades de una recompensa personal de una sola vez.',
        },
      },
    ],
  },
  {
    version: '2.11.0',
    date: '2026-10-12',
    entries: [
      {
        icon: '😴',
        tag: 'feature',
        title: {
          en: 'How did you sleep?',
          es: '¿Cómo dormiste?',
        },
        description: {
          en: 'Tell the app how you slept each morning and you start the day with more or less energy.',
          es: 'Cada mañana dile a la app cómo dormiste y arrancas el día con más o menos energía.',
        },
      },
      {
        icon: '🤝',
        tag: 'improvement',
        title: {
          en: 'Pacts, more flexible',
          es: 'Pactos, más flexibles',
        },
        description: {
          en: 'In Most in X days every check-in counts, and you choose which day the week starts. With Premium, photos from your gallery.',
          es: 'En Más en X días cuenta cada check-in, y tú eliges qué día empieza la semana. Con Premium, fotos de la galería.',
        },
      },
    ],
  },
  {
    version: '2.10.0',
    date: '2026-10-08',
    entries: [
      {
        icon: '🧠',
        tag: 'feature',
        title: {
          en: 'Your context for the magic',
          es: 'Tu contexto para la magia',
        },
        description: {
          en: 'Tell it who you are and what each skill means to you, and the plans it builds fit your life. With Premium.',
          es: 'Cuéntale quién eres y qué significa cada habilidad para ti, y los planes que te arma encajan con tu vida. Con Premium.',
        },
      },
      {
        icon: '🕐',
        tag: 'feature',
        title: {
          en: 'Your tasks, straight into the routine',
          es: 'Tus tareas, directas a la rutina',
        },
        description: {
          en: 'Select several tasks and decide where they go in Time Blocking: at the time you choose or in the next free gap.',
          es: 'Selecciona varias tareas y decide dónde van en Time Blocking: a la hora que elijas o en el siguiente hueco libre.',
        },
      },
      {
        icon: '🤝',
        tag: 'improvement',
        title: {
          en: 'Pact check-ins without a connection',
          es: 'Check-ins de pactos sin conexión',
        },
        description: {
          en: "Check-ins are saved on your phone and sent on their own when you're back online.",
          es: 'Se guardan en el móvil y se envían solos cuando vuelve la red.',
        },
      },
      {
        icon: '🔧',
        tag: 'fix',
        title: {
          en: 'Signing in keeps your progress',
          es: 'Iniciar sesión conserva tu progreso',
        },
        description: {
          en: 'Fixed a case where signing in on a phone another account had used could reset your profile.',
          es: 'Arreglado un caso en el que iniciar sesión en un móvil que había usado otra cuenta podía reiniciar tu perfil.',
        },
      },
    ],
  },
  {
    version: '2.8.4',
    date: '2026-10-02',
    codename: {
      en: 'Pacts',
      es: 'Pactos',
    },
    entries: [
      {
        icon: '🤝',
        tag: 'feature',
        title: {
          en: 'Pacts: challenge someone',
          es: 'Pactos: reta a alguien',
        },
        description: {
          en: 'Pick a task and a rival and compete in Race to the finish, Survival or Most in X days. Every step is proven with a photo, and whoever delivers wins.',
          es: 'Elige una tarea y un rival y competid en Carrera final, Supervivencia o Más en X días. Cada avance se demuestra con una foto, y quien cumpla gana.',
        },
      },
      {
        icon: '🧙',
        tag: 'improvement',
        title: {
          en: 'Your character, redrawn',
          es: 'Tu personaje, redibujado',
        },
        description: {
          en: 'Bodies and clothes with new art from head to toe. And your avatar shows its face in your pacts too.',
          es: 'Cuerpos y ropa con arte nuevo de pies a cabeza. Y tu avatar también da la cara en tus pactos.',
        },
      },
      {
        icon: '✨',
        tag: 'improvement',
        title: {
          en: 'Plan my day',
          es: 'Arma mi día',
        },
        description: {
          en: 'Magic planning fits your missions into the day without you typing a thing, and you can adjust the plan just by asking in your own words.',
          es: 'La planificación mágica coloca tus misiones en el día sin que escribas nada, y puedes ajustar el plan pidiéndoselo con tus palabras.',
        },
      },
      {
        icon: '⏰',
        tag: 'feature',
        title: {
          en: 'A reminder for every task',
          es: 'Un aviso para cada tarea',
        },
        description: {
          en: 'Give each task its own reminder. Complete it from the notification and your loot is waiting when you open the app.',
          es: 'Ponle a cada tarea su propio recordatorio. Si la completas desde la notificación, tu botín te espera al abrir la app.',
        },
      },
      {
        icon: '🎉',
        tag: 'improvement',
        title: {
          en: 'Every win, celebrated',
          es: 'Cada logro, celebrado',
        },
        description: {
          en: 'Tasks, streaks and levels are celebrated at their own size, and your progress bars move on from where you left them.',
          es: 'Tareas, rachas y niveles se celebran a su medida, y tus barras de progreso avanzan desde donde las dejaste.',
        },
      },
    ],
  },
  {
    version: '2.8.2',
    date: '2026-09-14',
    codename: {
      en: 'Logbook',
      es: 'Bitácora',
    },
    entries: [
      {
        icon: '📖',
        tag: 'feature',
        title: {
          en: 'Your Logbook',
          es: 'Tu Bitácora',
        },
        description: {
          en: 'Your history is now a book of days you can leaf through: what you completed, what slipped, the levels you gained and the streaks you kept alive.',
          es: 'Tu historial ahora es un libro de días que puedes hojear: lo que lograste, lo que se te escapó, los niveles que subiste y las rachas que mantuviste vivas.',
        },
      },
      {
        icon: '🕐',
        tag: 'improvement',
        title: {
          en: 'Time Blocking, redesigned',
          es: 'Time Blocking, rediseñado',
        },
        description: {
          en: 'Your day as a clock where every block is an arc you drag, a deck of block cards, and gaps that now suggest what to do with them.',
          es: 'Tu jornada como un reloj donde cada bloque es un arco que arrastras, una mano de cartas de bloques y huecos que ahora te sugieren qué hacer con ellos.',
        },
      },
    ],
  },
  {
    version: '2.8.0',
    date: '2026-08-30',
    codename: {
      en: 'Task of destiny',
      es: 'Tarea del destino',
    },
    entries: [
      {
        icon: '🎰',
        tag: 'feature',
        title: {
          en: 'Task of destiny',
          es: 'Tarea del destino',
        },
        description: {
          en: 'Bet your coins, pull the lever and let the machine pick your next task. Finish it and the pot comes back multiplied.',
          es: 'Apuesta tus monedas, tira de la palanca y deja que la máquina elija tu próxima tarea. Complétala y el bote vuelve multiplicado.',
        },
      },
      {
        icon: '🔥',
        tag: 'feature',
        title: {
          en: 'Your consistency on the home screen',
          es: 'Tu constancia en la pantalla de inicio',
        },
        description: {
          en: 'A new widget shows the grid of the task or skill you choose, so you can check your streak without opening the app.',
          es: 'Un widget nuevo muestra la cuadrícula de la tarea o habilidad que elijas, para ver tu racha sin abrir la app.',
        },
      },
      {
        icon: '🤖',
        tag: 'fix',
        title: {
          en: 'Widgets are back on Android',
          es: 'Los widgets vuelven a Android',
        },
        description: {
          en: 'Your tasks live on the home screen again, and now they speak your language.',
          es: 'Tus tareas están otra vez en la pantalla de inicio, y ahora hablan tu idioma.',
        },
      },
    ],
  },
  {
    version: '2.7.4',
    date: '2026-08-15',
    codename: {
      en: 'Deadline Reminders',
      es: 'Recordatorios de fecha límite',
    },
    entries: [
      {
        icon: '\u23f0',
        tag: 'feature',
        title: {
          en: 'Deadline reminders',
          es: 'Recordatorios de fecha límite',
        },
        description: {
          en: 'Any task with a due date can now warn you before it lands. One-off deadlines take an exact time of day, and you can mute the reminder on a task without touching the rest. Translated into all eight supported languages.',
          es: 'Cualquier tarea con fecha de entrega puede avisarte antes de que llegue. Las fechas puntuales admiten una hora exacta, y puedes silenciar el aviso de una tarea concreta sin tocar las demás. Traducido a los ocho idiomas de la app.',
        },
      },
      {
        icon: '\ud83e\udde9',
        tag: 'feature',
        title: {
          en: 'Widget shows only what matters',
          es: 'El widget muestra solo lo que importa',
        },
        description: {
          en: 'Choose which categories appear in the home-screen widget from Preferences.',
          es: 'Elige desde Preferencias qué categorías aparecen en el widget de la pantalla de inicio.',
        },
      },
      {
        icon: '\ud83d\udd14',
        tag: 'improvement',
        title: {
          en: 'Notifications that actually arrive',
          es: 'Notificaciones que sí llegan',
        },
        description: {
          en: 'Smart notifications get their own Android channel, and on iOS we now work around the 64-pending limit so nothing gets dropped in silence. Permission state is read from the system instead of assumed.',
          es: 'Las notificaciones inteligentes tienen su propio canal en Android, y en iOS ya esquivamos el límite de 64 pendientes para que ninguna se pierda en silencio. El permiso se consulta al sistema en vez de darlo por hecho.',
        },
      },
      {
        icon: '\ud83e\udeb6',
        tag: 'improvement',
        title: {
          en: 'A lighter app',
          es: 'Una app más ligera',
        },
        description: {
          en: 'We compressed the sounds, dropped artwork no screen was reaching and stored the rest at the size it is actually drawn.',
          es: 'Comprimimos los sonidos, quitamos ilustraciones a las que no llegaba ninguna pantalla y guardamos el resto al tamaño al que se dibujan de verdad.',
        },
      },
    ],
  },
  {
    version: '2.7.3',
    date: '2026-08-13',
    codename: {
      en: 'Subtasks',
      es: 'Subtareas',
    },
    entries: [
      {
        icon: '\u2611\ufe0f',
        tag: 'feature',
        title: {
          en: 'Subtasks, up to 20 per task',
          es: 'Subtareas, hasta 20 por tarea',
        },
        description: {
          en: 'Break a big task into a checklist. Tick the items off and the checkbox on the card doubles as a progress ring that fills as you advance. Completing the parent checks everything, and vice versa.',
          es: 'Divide una tarea grande en una lista. Ve marcando y la casilla de la tarjeta se convierte en un anillo de progreso que se llena según avanzas. Completar la tarea marca todo, y al revés también.',
        },
      },
      {
        icon: '\ud83d\udccb',
        tag: 'improvement',
        title: {
          en: 'Task detail, reorganized',
          es: 'El detalle de tarea, reorganizado',
        },
        description: {
          en: 'Identity, subtasks and costs each get their own block instead of one long list.',
          es: 'Identidad, subtareas y costes tienen cada uno su bloque, en vez de una lista larga.',
        },
      },
      {
        icon: '\ud83d\uddc2\ufe0f',
        tag: 'feature',
        title: {
          en: 'Collapsible category groups',
          es: 'Grupos de categorías plegables',
        },
        description: {
          en: 'Fold away the categories you are not working on. The app remembers how you left them.',
          es: 'Pliega las categorías en las que no estás trabajando. La app recuerda cómo las dejaste.',
        },
      },
      {
        icon: '\ud83c\udf0d',
        tag: 'improvement',
        title: {
          en: 'Six more languages for starter tasks',
          es: 'Seis idiomas más en las tareas iniciales',
        },
        description: {
          en: 'The 78 starter-task texts now speak German, French, Italian, Portuguese, Russian and Ukrainian.',
          es: 'Los 78 textos de tareas iniciales ya hablan alemán, francés, italiano, portugués, ruso y ucraniano.',
        },
      },
    ],
  },
  {
    version: '2.7.2',
    date: '2026-08-03',
    codename: {
      en: 'Home Screen Widget',
      es: 'Widget de pantalla de inicio',
    },
    entries: [
      {
        icon: '\ud83d\udcf1',
        tag: 'feature',
        title: {
          en: 'The iOS widget, redesigned',
          es: 'El widget de iOS, rediseñado',
        },
        description: {
          en: 'Pixel-art console look, live sync with the app, a badge for recurring tasks and X/N progress on flexible goals. The NEW TASK button opens the create sheet straight from the home screen.',
          es: 'Aspecto de consola pixel art, sincronización en vivo con la app, distintivo para las tareas recurrentes y progreso X/N en las metas flexibles. El botón NUEVA TAREA abre el formulario desde la propia pantalla de inicio.',
        },
      },
      {
        icon: '\ud83d\uddc4\ufe0f',
        tag: 'feature',
        title: {
          en: 'Archive by hand, in batches',
          es: 'Archiva a mano y por lotes',
        },
        description: {
          en: 'Archive any task with a swipe or from its detail, and switch on selection mode to act on several at once.',
          es: 'Archiva cualquier tarea deslizando o desde su detalle, y activa el modo selección para actuar sobre varias a la vez.',
        },
      },
      {
        icon: '\u23f3',
        tag: 'improvement',
        title: {
          en: 'Time Blocking, front and center',
          es: 'Time Blocking, en primer plano',
        },
        description: {
          en: 'It takes its own slot in the navigation bar, and routine templates now carry their own icon and color.',
          es: 'Ocupa su propio hueco en la barra de navegación, y las plantillas de rutina llevan ahora icono y color propios.',
        },
      },
      {
        icon: '\ud83d\udd12',
        tag: 'improvement',
        title: {
          en: 'Deleting your account deletes your data',
          es: 'Borrar la cuenta borra tus datos',
        },
        description: {
          en: 'Account deletion now purges your data in the cloud first, as the GDPR requires.',
          es: 'Al borrar la cuenta se eliminan primero tus datos en la nube, como exige el RGPD.',
        },
      },
    ],
  },
  {
    version: '2.7.1',
    date: '2026-07-20',
    codename: {
      en: 'New Create Task',
      es: 'Nuevo crear tarea',
    },
    entries: [
      {
        icon: '\u270f\ufe0f',
        tag: 'feature',
        title: {
          en: 'Create Task, rebuilt from scratch',
          es: 'Crear tarea, reconstruido de cero',
        },
        description: {
          en: 'A new modal with one sheet per field: category, description, skills, difficulty, duration, frequency, due date, cost and rewards. Editing an existing task uses exactly the same screen.',
          es: 'Un modal nuevo con una hoja por campo: categoría, descripción, skills, dificultad, duración, frecuencia, fecha de entrega, coste y recompensas. Editar una tarea existente usa exactamente la misma pantalla.',
        },
      },
      {
        icon: '\ud83d\udcc5',
        tag: 'feature',
        title: {
          en: 'Frequency, the way you think about it',
          es: 'La frecuencia, como te la imaginas',
        },
        description: {
          en: 'Weekly by picking days, monthly on a grid, yearly on a calendar. The custom option keeps the classic weekday picker.',
          es: 'Semanal eligiendo días, mensual sobre una cuadrícula, anual sobre un calendario. La opción personalizada conserva el selector de días de siempre.',
        },
      },
      {
        icon: '\ud83c\udfa8',
        tag: 'improvement',
        title: {
          en: 'Pixel-art icons everywhere',
          es: 'Iconos pixel art por todas partes',
        },
        description: {
          en: 'Category, due date, duration and the more-options rows get their own artwork, and the reward sheet shows the XP each skill would lose.',
          es: 'Categoría, fecha de entrega, duración y las filas de más opciones tienen su propia ilustración, y la hoja de recompensas muestra el XP que perdería cada skill.',
        },
      },
    ],
  },
  {
    version: '2.7.0',
    date: '2026-07-09',
    codename: {
      en: 'Cloud Sync',
      es: 'Sincronización en la nube',
    },
    entries: [
      {
        icon: '\u2601\ufe0f',
        tag: 'feature',
        title: {
          en: 'Your adventure, on every device',
          es: 'Tu aventura, en todos tus dispositivos',
        },
        description: {
          en: 'Sync is on by default. Log in on a new phone and everything restores from the cloud, and you get into the app straight away while it downloads in the background instead of staring at a loader.',
          es: 'La sincronización viene activada. Inicia sesión en un móvil nuevo y todo se restaura desde la nube: entras en la app al momento y la descarga sigue de fondo, en vez de quedarte mirando una pantalla de carga.',
        },
      },
      {
        icon: '\ud83d\udd04',
        tag: 'improvement',
        title: {
          en: 'Always up to date',
          es: 'Siempre al día',
        },
        description: {
          en: 'Pull down to force a real sync, and coming back to the app checks for changes on its own.',
          es: 'Desliza hacia abajo para forzar una sincronización de verdad, y al volver a la app se comprueban los cambios sola.',
        },
      },
      {
        icon: '\ud83c\udff7\ufe0f',
        tag: 'feature',
        title: {
          en: 'Several categories per task',
          es: 'Varias categorías por tarea',
        },
        description: {
          en: 'Tag a task with as many categories as it needs, instead of picking just one.',
          es: 'Etiqueta una tarea con tantas categorías como necesite, en vez de elegir una sola.',
        },
      },
      {
        icon: '\ud83e\uddcd',
        tag: 'improvement',
        title: {
          en: 'Your avatar travels with you',
          es: 'Tu avatar viaja contigo',
        },
        description: {
          en: 'The avatar syncs across devices, and the tutorials no longer replay every time you log back in or set up a new phone.',
          es: 'El avatar se sincroniza entre dispositivos, y los tutoriales ya no se repiten cada vez que vuelves a iniciar sesión o estrenas móvil.',
        },
      },
    ],
  },
  {
    version: '2.6.8',
    date: '2026-06-05',
    codename: {
      en: 'Smart Notifications',
      es: 'Notificaciones inteligentes',
    },
    entries: [
      {
        icon: '\ud83d\udd14',
        tag: 'feature',
        title: {
          en: 'Smart Notifications are here',
          es: 'Llegan las notificaciones inteligentes',
        },
        description: {
          en: "Skillion now nudges you at exactly the right moment \u2014 keep your streaks alive, never miss a recurring task, and get a heads-up when a skill needs attention. Fully customizable: choose the categories you want and set Quiet Hours so you're never disturbed.",
          es: 'Skillion ahora te avisa justo en el momento adecuado: mantén vivas tus rachas, no te pierdas ninguna tarea recurrente y recibe un aviso cuando una skill necesite atención. Totalmente personalizable: elige las categorías que quieras y configura las Horas de silencio para que nunca te molesten.',
        },
      },
      {
        icon: '\ud83d\udd50',
        tag: 'fix',
        title: {
          en: 'Time Blocking, rock-solid',
          es: 'Time Blocking, sólido como una roca',
        },
        description: {
          en: 'Your "Rocks" now stay locked in place when you rearrange your day, "Start Now" cleanly snaps tasks to the current time, and "Restart Routine" behaves exactly as you\'d expect.',
          es: 'Tus "Rocas" ahora se quedan fijas en su sitio cuando reorganizas tu día, "Empezar ahora" encaja las tareas limpiamente en la hora actual y "Reiniciar rutina" se comporta exactamente como esperas.',
        },
      },
      {
        icon: '\ud83d\uddc4\ufe0f',
        tag: 'feature',
        title: {
          en: 'Task Archiving, your way',
          es: 'Archivado de tareas, a tu manera',
        },
        description: {
          en: 'Single and recurring tasks get their own auto-archive switch, and when you turn it off the app asks whether to recover what it archived or leave it be.',
          es: 'Las tareas sueltas y las recurrentes tienen su propio interruptor de archivado automático, y al desactivarlo la app te pregunta si quieres recuperar lo archivado o dejarlo como está.',
        },
      },
      {
        icon: '\u2728',
        tag: 'improvement',
        title: {
          en: 'Smarter & smoother',
          es: 'Mas inteligente y fluido',
        },
        description: {
          en: 'Improved AI suggestions and general performance under the hood.',
          es: 'Mejoras en las sugerencias de IA y en el rendimiento general bajo el capó.',
        },
      },
    ],
  },
  {
    version: '2.6.7',
    date: '2026-05-26',
    codename: {
      en: 'Block Reminders',
      es: 'Avisos por bloque',
    },
    entries: [
      {
        icon: '\u23f1\ufe0f',
        tag: 'feature',
        title: {
          en: 'Reminders for each time block',
          es: 'Avisos para cada bloque de tiempo',
        },
        description: {
          en: 'Every block in Time Blocking can warn you before it starts, with the amount of notice you choose. The reminder uses the name of the task linked to the block.',
          es: 'Cada bloque de Time Blocking puede avisarte antes de empezar, con la antelación que elijas. El aviso usa el nombre de la tarea enlazada al bloque.',
        },
      },
      {
        icon: '\ud83d\uddd1\ufe0f',
        tag: 'improvement',
        title: {
          en: 'Safer deletion',
          es: 'Borrado más seguro',
        },
        description: {
          en: 'Deleting a task or a skill is now reversible under the hood, so nothing disappears for good by accident.',
          es: 'Borrar una tarea o una skill es ahora reversible por dentro, así que nada desaparece para siempre por accidente.',
        },
      },
      {
        icon: '\ud83d\udcbe',
        tag: 'fix',
        title: {
          en: 'Backups and updates, made safe',
          es: 'Copias y actualizaciones, a salvo',
        },
        description: {
          en: 'Restoring an older backup no longer crashes, and we closed a migration that could take tasks with it while updating. If you were on the previous build, this is the one you want.',
          es: 'Restaurar una copia antigua ya no cierra la app, y cerramos una migración que podía llevarse tareas por delante al actualizar. Si venías de la versión anterior, está es la que quieres.',
        },
      },
    ],
  },
  {
    version: '2.6.5',
    date: '2026-05-14',
    codename: {
      en: 'Your Day, Your Clock',
      es: 'Tu día, tu reloj',
    },
    entries: [
      {
        icon: '\ud83d\udd01',
        tag: 'feature',
        title: {
          en: 'Recurring tasks that bend',
          es: 'Tareas recurrentes que se adaptan',
        },
        description: {
          en: 'Recurring tasks got flexible, starting with setting which day your week begins on.',
          es: 'Las tareas recurrentes se volvieron flexibles, empezando por elegir qué día empieza tu semana.',
        },
      },
      {
        icon: '\ud83c\udf10',
        tag: 'feature',
        title: {
          en: 'Daily reset in your own timezone',
          es: 'Reinicio diario en tu zona horaria',
        },
        description: {
          en: 'Pick the hour your day rolls over. If you go to bed at 3am, your day can end at 4.',
          es: 'Elige a qué hora cambia tu día. Si te acuestas a las 3, tu día puede acabar a las 4.',
        },
      },
      {
        icon: '\ud83d\udcf3',
        tag: 'improvement',
        title: {
          en: 'The first steps, now you can feel them',
          es: 'Los primeros pasos, ahora se sienten',
        },
        description: {
          en: 'The phone answers you with a vibration that builds as you move through the first steps.',
          es: 'El móvil te responde con una vibración que va subiendo mientras avanzas por los primeros pasos.',
        },
      },
      {
        icon: '\ud83d\udc1b',
        tag: 'fix',
        title: {
          en: 'A round of task fixes',
          es: 'Una ronda de arreglos en tareas',
        },
        description: {
          en: 'You can clear a task category, edit tasks worth 0 coins, and undo now gives back luck and overdue rewards exactly as they were. Reward animations survive leaving the screen.',
          es: 'Ya puedes quitar la categoría de una tarea, editar tareas de 0 monedas, y deshacer devuelve la suerte y las penalizaciones exactamente como estaban. Las animaciones de recompensa sobreviven al salir de la pantalla.',
        },
      },
    ],
  },
];

// ----------------------------------------------------------------------------
// UI strings for the page chrome (everything that is NOT a changelog entry).
// ----------------------------------------------------------------------------
export const changelogUi = {
  metaTitle: {
    en: "What's New — Skillion | Patch Notes & Updates",
    es: 'Novedades — Skillion | Notas de versión y actualizaciones',
  },
  metaDescription: {
    en: 'See the latest Skillion updates: new features, fixes and improvements. Level up your habits with every release.',
    es: 'Descubre las últimas novedades de Skillion: nuevas funciones, arreglos y mejoras. Sube de nivel tus hábitos en cada versión.',
  },
  heroEyebrow: {
    en: 'Patch Notes',
    es: 'Registro de cambios',
  },
  heroTitle: {
    en: "What's New",
    es: 'Novedades',
  },
  heroSubtitle: {
    en: 'Every update makes your adventure better. Here is what changed.',
    es: 'Cada actualización mejora tu aventura. Esto es lo que cambió.',
  },
  versionLabel: {
    en: 'Version',
    es: 'Versión',
  },
  latestBadge: {
    en: 'LATEST',
    es: 'ULTIMA',
  },
  // Sin flecha decorativa: Press Start 2P no trae ese glifo y el navegador lo
  // saca de otra fuente, más pequeño y desalineado. Sin tilde en MAS por el
  // mismo motivo (la fuente no tiene mayúsculas acentuadas).
  showMore: {
    en: 'SHOW MORE VERSIONS',
    es: 'VER MAS VERSIONES',
  },
  backHome: {
    en: 'Back to home',
    es: 'Volver al inicio',
  },
  thanksTitle: {
    en: 'Thanks for leveling up with us!',
    es: '¡Gracias por subir de nivel con nosotros!',
  },
  thanksText: {
    en: 'Keep your streak alive. Your next level is one quest away.',
    es: 'Mantén viva tu racha. Tu próximo nivel está a una misión de distancia.',
  },
  tags: {
    feature: { en: 'NEW', es: 'NUEVO' },
    fix: { en: 'FIXED', es: 'ARREGLADO' },
    improvement: { en: 'IMPROVED', es: 'MEJORADO' },
  } as Record<ChangelogTag, Localized>,
} as const;

export type Lang = 'en' | 'es';

/** Format an ISO date into a localized, human-readable string. */
export function formatDate(iso: string, lang: Lang): string {
  const [y, m, d] = iso.split('-').map(Number);
  // Use UTC to avoid off-by-one from the local timezone.
  const date = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-ES' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
