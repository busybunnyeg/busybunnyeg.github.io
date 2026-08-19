/* Busy Bunny — single source of truth for catalog, sizing & pricing.
   Toy "img" fields are hand-drawn flat vector icons (original artwork, not photos) —
   swap for real product photos later if the catalog is reshot. */

const REGULAR_TOY_PRICE = 100;
const ADVANCED_TOY_PRICE = 170;

const CATALOG_SECTIONS = [
  {
    id: 'opening_closing',
    name: { ar: 'مهارات الفتح والغلق', en: 'Opening & Closing Skills' },
    blurb: { ar: 'بيبنوا استقلالية طفلك بمهارات حياتية حقيقية', en: 'Build independence through real-life skills' },
    price: REGULAR_TOY_PRICE,
    toys: [
      { id: 'door_lock', img: '<svg viewBox="0 0 64 64"><rect x="14" y="4" width="36" height="56" rx="4" fill="#f4a9c6" stroke="#3a2150" stroke-width="2.5"/><circle cx="40" cy="34" r="5" fill="#d9a441" stroke="#3a2150" stroke-width="2"/><rect x="38.5" y="34" width="3" height="7" fill="#3a2150"/></svg>', name: { ar: 'قفل الباب', en: 'Door Lock' } },
      { id: 'chain_lock', img: '<svg viewBox="0 0 64 64"><g fill="none" stroke="#96a0ac" stroke-width="6" stroke-linecap="round"><ellipse cx="16" cy="16" rx="9" ry="6" transform="rotate(40 16 16)"/><ellipse cx="28" cy="26" rx="9" ry="6" transform="rotate(-40 28 26)"/><ellipse cx="40" cy="38" rx="9" ry="6" transform="rotate(40 40 38)"/><ellipse cx="52" cy="48" rx="9" ry="6" transform="rotate(-40 52 48)"/></g></svg>', name: { ar: 'جنزير القفل', en: 'Chain Lock' } },
      { id: 'socket_plug', img: '<svg viewBox="0 0 64 64"><rect x="8" y="14" width="26" height="36" rx="6" fill="#fff" stroke="#3a2150" stroke-width="2.5"/><circle cx="16" cy="26" r="2.5" fill="#3a2150"/><circle cx="26" cy="26" r="2.5" fill="#3a2150"/><path d="M16 38 q5 6 10 0" fill="none" stroke="#3a2150" stroke-width="2.5"/><rect x="38" y="24" width="18" height="16" rx="3" fill="#3fb6ff" stroke="#3a2150" stroke-width="2.5"/><rect x="42" y="14" width="3" height="10" fill="#8b95a1"/><rect x="50" y="14" width="3" height="10" fill="#8b95a1"/></svg>', name: { ar: 'بريزة وفيشة', en: 'Socket & Plug' } },
      { id: 'hook_eye', img: '<svg viewBox="0 0 64 64"><path d="M24 10 v20 q0 12 12 12" fill="none" stroke="#c68958" stroke-width="5" stroke-linecap="round"/><circle cx="44" cy="44" r="9" fill="none" stroke="#c68958" stroke-width="5"/></svg>', name: { ar: 'خطاف وعروة', en: 'Hook & Eye' } },
      { id: 'zipper', img: '<svg viewBox="0 0 64 64"><rect x="26" y="6" width="4" height="52" fill="#3a2150"/><rect x="34" y="6" width="4" height="52" fill="#3a2150"/><g fill="#8b95a1"><rect x="24" y="12" width="8" height="4"/><rect x="32" y="20" width="8" height="4"/><rect x="24" y="28" width="8" height="4"/><rect x="32" y="36" width="8" height="4"/><rect x="24" y="44" width="8" height="4"/></g><rect x="24" y="50" width="16" height="10" rx="3" fill="#ffd23f" stroke="#3a2150" stroke-width="2"/></svg>', name: { ar: 'سوستة', en: 'Zipper' } },
      { id: 'light_switch', img: '<svg viewBox="0 0 64 64"><rect x="14" y="8" width="36" height="48" rx="6" fill="#fff" stroke="#3a2150" stroke-width="2.5"/><rect x="26" y="18" width="12" height="20" rx="4" fill="#f4a9c6" stroke="#3a2150" stroke-width="2"/></svg>', name: { ar: 'مفتاح النور', en: 'Light Switch' } },
      { id: 'velcro', img: '<svg viewBox="0 0 64 64"><rect x="8" y="24" width="48" height="16" rx="8" fill="#dcd3ea" stroke="#3a2150" stroke-width="2.5"/><g fill="#3a2150"><circle cx="16" cy="28" r="1.4"/><circle cx="22" cy="32" r="1.4"/><circle cx="28" cy="28" r="1.4"/><circle cx="34" cy="32" r="1.4"/><circle cx="40" cy="28" r="1.4"/><circle cx="46" cy="32" r="1.4"/></g></svg>', name: { ar: 'فيلكرو', en: 'Velcro' } },
      { id: 'slide_bolt', img: '<svg viewBox="0 0 64 64"><rect x="10" y="26" width="44" height="12" rx="3" fill="#b0b7c0" stroke="#3a2150" stroke-width="2.5"/><rect x="28" y="22" width="14" height="20" rx="3" fill="#7c8591" stroke="#3a2150" stroke-width="2"/></svg>', name: { ar: 'ترباس', en: 'Slide Bolt' } },
      { id: 'lacing_blimp', img: '<svg viewBox="0 0 64 64"><ellipse cx="32" cy="24" rx="18" ry="20" fill="#ff8fb3" stroke="#3a2150" stroke-width="2.5"/><path d="M20 40 L26 50 M32 42 L32 52 M44 40 L38 50" stroke="#3a2150" stroke-width="2" fill="none"/><rect x="26" y="52" width="12" height="8" rx="2" fill="#c68958" stroke="#3a2150" stroke-width="2"/></svg>', name: { ar: 'بالونة التربيط', en: 'Lacing Blimp' } },
      { id: 'lacing', img: '<svg viewBox="0 0 64 64"><rect x="8" y="20" width="48" height="24" rx="4" fill="#f0dcc0" stroke="#3a2150" stroke-width="2.5"/><g fill="#3a2150"><circle cx="16" cy="26" r="2"/><circle cx="16" cy="38" r="2"/><circle cx="30" cy="26" r="2"/><circle cx="30" cy="38" r="2"/><circle cx="44" cy="26" r="2"/><circle cx="44" cy="38" r="2"/></g><path d="M16 26 L30 38 L30 26 L44 38" fill="none" stroke="#3fb6ff" stroke-width="2.5"/></svg>', name: { ar: 'تربيط', en: 'Lacing' } },
      { id: 'buckles', img: '<svg viewBox="0 0 64 64"><rect x="6" y="28" width="20" height="10" rx="2" fill="#9b5de5"/><rect x="38" y="28" width="20" height="10" rx="2" fill="#9b5de5"/><rect x="24" y="20" width="16" height="24" rx="3" fill="none" stroke="#3a2150" stroke-width="3"/><rect x="30" y="28" width="4" height="10" fill="#3a2150"/></svg>', name: { ar: 'إبزيمات', en: 'Buckles' } }
    ]
  },
  {
    id: 'fine_motor',
    name: { ar: 'المهارات الحركية الدقيقة', en: 'Fine Motor Skills' },
    blurb: { ar: 'بتتحسن من خلال الأزرار وأنشطة اللف والدوران', en: 'Enhanced by buttons & spinning activities' },
    price: REGULAR_TOY_PRICE,
    toys: [
      { id: 'alarm_clock', img: '<svg viewBox="0 0 64 64"><circle cx="20" cy="14" r="5" fill="#ffd23f" stroke="#3a2150" stroke-width="2"/><circle cx="44" cy="14" r="5" fill="#ffd23f" stroke="#3a2150" stroke-width="2"/><circle cx="32" cy="36" r="22" fill="#fff6df" stroke="#3a2150" stroke-width="3"/><circle cx="32" cy="36" r="2" fill="#3a2150"/><path d="M32 36 L32 24 M32 36 L40 40" stroke="#3a2150" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>', name: { ar: 'ساعة منبه', en: 'Alarm Clock' } },
      { id: 'push_bell', img: '<svg viewBox="0 0 64 64"><ellipse cx="32" cy="40" rx="22" ry="8" fill="#dcdfe4" stroke="#3a2150" stroke-width="2.5"/><path d="M12 40 a20 22 0 0 1 40 0z" fill="#3fb6ff" stroke="#3a2150" stroke-width="2.5"/><circle cx="32" cy="26" r="5" fill="#fff" stroke="#3a2150" stroke-width="2"/></svg>', name: { ar: 'جرس ضغط', en: 'Push Bell' } },
      { id: 'rotary_phone', img: '<svg viewBox="0 0 64 64"><rect x="12" y="30" width="40" height="24" rx="6" fill="#f0dcc0" stroke="#3a2150" stroke-width="2.5"/><circle cx="32" cy="30" r="16" fill="#fff" stroke="#3a2150" stroke-width="2.5"/><g fill="#3a2150"><circle cx="32" cy="18" r="1.6"/><circle cx="42" cy="22" r="1.6"/><circle cx="46" cy="30" r="1.6"/><circle cx="42" cy="38" r="1.6"/><circle cx="32" cy="42" r="1.6"/><circle cx="22" cy="38" r="1.6"/><circle cx="18" cy="30" r="1.6"/><circle cx="22" cy="22" r="1.6"/></g></svg>', name: { ar: 'تليفون دائري', en: 'Rotary Phone' } },
      { id: 'cloud_beads', img: '<svg viewBox="0 0 64 64"><path d="M18 26 a10 10 0 0 1 19 -4 a8 8 0 0 1 9 8 a8 8 0 0 1 -2 16 h-24 a9 9 0 0 1 -2 -20z" fill="#eaf6ff" stroke="#3a2150" stroke-width="2.5"/><g stroke="#3a2150" stroke-width="1.6"><line x1="20" y1="42" x2="20" y2="52"/><line x1="32" y1="42" x2="32" y2="54"/><line x1="44" y1="42" x2="44" y2="52"/></g><g fill="#f4a9c6" stroke="#3a2150" stroke-width="1.5"><circle cx="20" cy="54" r="3.5"/><circle cx="32" cy="56" r="3.5"/><circle cx="44" cy="54" r="3.5"/></g></svg>', name: { ar: 'سحابة الخرز', en: 'Cloud Beads' } },
      { id: 'turning_discs', img: '<svg viewBox="0 0 64 64"><circle cx="24" cy="32" r="16" fill="#c9e4ff" stroke="#3a2150" stroke-width="2.5"/><circle cx="24" cy="32" r="4" fill="#3a2150"/><circle cx="46" cy="20" r="8" fill="#ffd23f" stroke="#3a2150" stroke-width="2"/><circle cx="46" cy="20" r="2" fill="#3a2150"/></svg>', name: { ar: 'أقراص دوارة', en: 'Turning Discs' } },
      { id: 'counting_beads', img: '<svg viewBox="0 0 64 64"><rect x="8" y="14" width="48" height="36" rx="4" fill="none" stroke="#c68958" stroke-width="3"/><line x1="16" y1="32" x2="48" y2="32" stroke="#8b95a1" stroke-width="2"/><g fill="#ff6b6b" stroke="#3a2150" stroke-width="1.5"><circle cx="20" cy="32" r="4"/><circle cx="30" cy="32" r="4"/></g><g fill="#3fb6ff" stroke="#3a2150" stroke-width="1.5"><circle cx="40" cy="32" r="4"/><circle cx="46" cy="32" r="4"/></g></svg>', name: { ar: 'خرز العد', en: 'Counting Beads' } },
      { id: 'numbers', img: '<svg viewBox="0 0 64 64"><text x="32" y="42" font-family="Baloo 2,sans-serif" font-weight="800" font-size="26" text-anchor="middle" fill="#9b5de5">123</text></svg>', name: { ar: 'أرقام', en: 'Numbers' } },
      { id: 'remote_control', img: '<svg viewBox="0 0 64 64"><rect x="22" y="6" width="20" height="52" rx="7" fill="#3a2150"/><circle cx="32" cy="18" r="4" fill="#ff6b6b"/><rect x="26" y="26" width="12" height="6" rx="2" fill="#dcdfe4"/><rect x="26" y="36" width="12" height="6" rx="2" fill="#dcdfe4"/><rect x="26" y="46" width="12" height="6" rx="2" fill="#dcdfe4"/></svg>', name: { ar: 'ريموت كنترول', en: 'Remote Control' } },
      { id: 'caster_wheel', img: '<svg viewBox="0 0 64 64"><rect x="24" y="6" width="16" height="10" rx="2" fill="#8b95a1"/><path d="M32 16 v10" stroke="#8b95a1" stroke-width="4"/><circle cx="32" cy="40" r="16" fill="#3a2150"/><circle cx="32" cy="40" r="7" fill="#b0b7c0"/></svg>', name: { ar: 'عجلة دوارة', en: 'Caster Wheel' } }
    ]
  },
  {
    id: 'sensory',
    name: { ar: 'الحواس والرؤية ومهارات الأصابع', en: 'Sensory, Visual & Finger Skills' },
    blurb: { ar: 'بتنشط الحواس والتناسق الحركي لليد', en: 'Stimulates the senses & hand coordination' },
    price: REGULAR_TOY_PRICE,
    toys: [
      { id: 'tracing_paths', img: '<svg viewBox="0 0 64 64"><path d="M8 44 Q18 20 32 44 T56 20" fill="none" stroke="#3a2150" stroke-width="3"/><circle cx="32" cy="44" r="5" fill="#ffd23f" stroke="#3a2150" stroke-width="1.5"/></svg>', name: { ar: 'مسارات التتبع', en: 'Tracing Paths' } },
      { id: 'airplane_propeller', img: '<svg viewBox="0 0 64 64"><path d="M6 34 h30 l10 -8 h6 l-6 8 h6 l6 4 -6 4 h-6 l6 8 h-6 l-10 -8 h-30z" fill="#c68958" stroke="#3a2150" stroke-width="2"/><ellipse cx="46" cy="34" rx="3" ry="10" fill="#dcdfe4" stroke="#3a2150" stroke-width="1.5"/></svg>', name: { ar: 'مروحة الطيارة', en: 'Airplane Propeller' } },
      { id: 'fidget_spinner', img: '<svg viewBox="0 0 64 64"><g fill="#ff5da2" stroke="#3a2150" stroke-width="2"><circle cx="32" cy="16" r="9"/><circle cx="18" cy="44" r="9"/><circle cx="46" cy="44" r="9"/></g><circle cx="32" cy="34" r="8" fill="#3a2150"/><circle cx="32" cy="34" r="3" fill="#fff"/></svg>', name: { ar: 'فيدجت سبينر', en: 'Fidget Spinner' } },
      { id: 'helicopter', img: '<svg viewBox="0 0 64 64"><ellipse cx="34" cy="34" rx="18" ry="10" fill="#8fd3a0" stroke="#3a2150" stroke-width="2"/><rect x="50" y="30" width="10" height="4" rx="2" fill="#8fd3a0" stroke="#3a2150" stroke-width="1.5"/><line x1="18" y1="20" x2="50" y2="20" stroke="#3a2150" stroke-width="2.5"/><circle cx="34" cy="20" r="2" fill="#3a2150"/></svg>', name: { ar: 'هليكوبتر', en: 'Helicopter' } },
      { id: 'sequin_board', img: '<svg viewBox="0 0 64 64"><rect x="10" y="10" width="44" height="44" rx="8" fill="#efe3ff" stroke="#3a2150" stroke-width="2.5"/><g fill="#ffd23f" opacity=".9"><circle cx="20" cy="20" r="4"/><circle cx="32" cy="20" r="4"/><circle cx="44" cy="20" r="4"/><circle cx="20" cy="32" r="4"/><circle cx="32" cy="32" r="4"/><circle cx="44" cy="32" r="4"/><circle cx="20" cy="44" r="4"/><circle cx="32" cy="44" r="4"/><circle cx="44" cy="44" r="4"/></g></svg>', name: { ar: 'لوحة الترتر', en: 'Sequin Board' } },
      { id: 'gear_wheels', img: '<svg viewBox="0 0 64 64"><g fill="#9b5de5" stroke="#3a2150" stroke-width="2"><circle cx="24" cy="30" r="12"/><circle cx="42" cy="42" r="9"/></g><circle cx="24" cy="30" r="4" fill="#fff"/><circle cx="42" cy="42" r="3" fill="#fff"/></svg>', name: { ar: 'تروس متحركة', en: 'Gear Wheels' }, smallExcluded: true },
      { id: 'spiral_track', img: '<svg viewBox="0 0 64 64"><path d="M32 32 m0 -18 a18 18 0 1 1 -12 31" fill="none" stroke="#3fb6ff" stroke-width="3.5" stroke-linecap="round"/><circle cx="20" cy="45" r="3" fill="#ffd23f"/></svg>', name: { ar: 'مسار حلزوني', en: 'Spiral Track' } },
      { id: 'mirror', img: '<svg viewBox="0 0 64 64"><ellipse cx="32" cy="24" rx="16" ry="18" fill="#eaf6ff" stroke="#c68958" stroke-width="4"/><rect x="29" y="40" width="6" height="16" rx="2" fill="#c68958"/></svg>', name: { ar: 'مرآة', en: 'Mirror' } },
      { id: 'shoelace', img: '<svg viewBox="0 0 64 64"><path d="M8 46 q0 -10 10 -12 l20 -6 q10 -2 16 4 q4 4 4 10 v4z" fill="#9b5de5" stroke="#3a2150" stroke-width="2.5"/><g stroke="#fff" stroke-width="2"><line x1="22" y1="34" x2="30" y2="42"/><line x1="30" y1="34" x2="22" y2="42"/><line x1="34" y1="32" x2="42" y2="40"/><line x1="42" y1="32" x2="34" y2="40"/></g></svg>', name: { ar: 'رباط الحذاء', en: 'Shoelace' } }
    ]
  },
  {
    id: 'advanced',
    name: { ar: 'أنشطة متقدمة', en: 'Advanced Activities' },
    blurb: { ar: 'للعد والتعرف على الصوت ومهارات الأصابع', en: 'For counting, sound recognition & finger skills' },
    price: ADVANCED_TOY_PRICE,
    toys: [
      { id: 'steering_wheel', img: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="22" fill="none" stroke="#3a2150" stroke-width="5"/><circle cx="32" cy="32" r="7" fill="#3a2150"/><g stroke="#3a2150" stroke-width="4"><line x1="32" y1="32" x2="32" y2="12"/><line x1="32" y1="32" x2="16" y2="42"/><line x1="32" y1="32" x2="48" y2="42"/></g></svg>', name: { ar: 'عجلة قيادة', en: 'Steering Wheel' }, smallExcluded: true },
      { id: 'shape_sorting', img: '<svg viewBox="0 0 64 64"><rect x="8" y="34" width="48" height="20" rx="4" fill="#f0dcc0" stroke="#3a2150" stroke-width="2.5"/><rect x="20" y="38" width="8" height="8" rx="1" fill="#3a2150"/><circle cx="44" cy="42" r="5" fill="#3a2150"/><polygon points="24,10 34,26 14,26" fill="#ff6b6b" stroke="#3a2150" stroke-width="2"/><rect x="38" y="10" width="14" height="14" fill="#3fb6ff" stroke="#3a2150" stroke-width="2"/></svg>', name: { ar: 'ترتيب الأشكال', en: 'Shape Sorting' }, smallPair: 'shape_xylo' },
      { id: 'latch_board', img: '<svg viewBox="0 0 64 64"><rect x="10" y="16" width="44" height="32" rx="4" fill="#dcdfe4" stroke="#3a2150" stroke-width="2.5"/><rect x="26" y="24" width="12" height="16" rx="2" fill="#c68958" stroke="#3a2150" stroke-width="2"/><circle cx="32" cy="32" r="2.5" fill="#3a2150"/></svg>', name: { ar: 'لوحة الأقفال', en: 'Latch Board' }, smallExcluded: true },
      { id: 'sliding_maze', img: '<svg viewBox="0 0 64 64"><path d="M8 16 h20 v14 h20 v14 h-28 v-14" fill="none" stroke="#c68958" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8" cy="16" r="4" fill="#ff5da2"/></svg>', name: { ar: 'متاهة منزلقة', en: 'Sliding Maze' }, smallExcluded: true },
      { id: 'light_switch_box', img: '<svg viewBox="0 0 64 64"><rect x="8" y="10" width="48" height="44" rx="6" fill="#fff" stroke="#3a2150" stroke-width="2.5"/><g fill="#9b5de5" stroke="#3a2150" stroke-width="1.5"><rect x="14" y="18" width="9" height="16" rx="3"/><rect x="27" y="18" width="9" height="16" rx="3"/><rect x="40" y="18" width="9" height="16" rx="3"/></g></svg>', name: { ar: 'صندوق مفاتيح الإضاءة', en: 'Light Switch Box' } },
      { id: 'xylophone', img: '<svg viewBox="0 0 64 64"><g stroke="#3a2150" stroke-width="1.5"><rect x="6" y="14" width="52" height="7" rx="2" fill="#ff6b6b"/><rect x="8" y="23" width="48" height="7" rx="2" fill="#ffd23f"/><rect x="10" y="32" width="44" height="7" rx="2" fill="#8fd3a0"/><rect x="12" y="41" width="40" height="7" rx="2" fill="#3fb6ff"/></g></svg>', name: { ar: 'إكسيليفون', en: 'Xylophone' }, smallPair: 'shape_xylo' },
      { id: 'abacus', img: '<svg viewBox="0 0 64 64"><rect x="8" y="8" width="48" height="48" rx="4" fill="none" stroke="#c68958" stroke-width="3"/><line x1="8" y1="22" x2="56" y2="22" stroke="#8b95a1" stroke-width="2"/><line x1="8" y1="42" x2="56" y2="42" stroke="#8b95a1" stroke-width="2"/><g fill="#ff5da2"><circle cx="18" cy="22" r="4"/><circle cx="30" cy="22" r="4"/></g><g fill="#3fb6ff"><circle cx="20" cy="42" r="4"/><circle cx="34" cy="42" r="4"/><circle cx="46" cy="42" r="4"/></g></svg>', name: { ar: 'عداد خرز', en: 'Abacus' } },
      { id: 'sand_timer', img: '<svg viewBox="0 0 64 64"><path d="M18 8 h28 l-14 24z" fill="#efe3ff" stroke="#3a2150" stroke-width="2.5"/><path d="M18 56 h28 l-14 -24z" fill="#efe3ff" stroke="#3a2150" stroke-width="2.5"/><rect x="16" y="6" width="32" height="4" rx="2" fill="#c68958"/><rect x="16" y="54" width="32" height="4" rx="2" fill="#c68958"/><path d="M28 20 l4 6 4 -6" fill="#ffd23f"/></svg>', name: { ar: 'ساعة رملية', en: 'Sand Timer' } }
    ]
  }
];

const BOARD_SIZES = [
  { id: 's',  dims: { ar: '٥٠ × ٣٥ سم', en: '50 × 35 cm' }, slots: 8,  shownPrice: 1300, price: 1000, printedPrice: 120 },
  { id: 'm',  dims: { ar: '٥٠ × ٧٠ سم', en: '50 × 70 cm' }, slots: 15, shownPrice: 2600, price: 2000, printedPrice: 225, badge: true },
  { id: 'l',  dims: { ar: '٦٠ × ٨٠ سم', en: '60 × 80 cm' }, slots: 22, shownPrice: 3900, price: 3000, printedPrice: 300, badge: true },
  { id: 'xl', dims: { ar: '١٠٠ × ٦٠ سم', en: '100 × 60 cm' }, slots: 30, shownPrice: 5200, price: 4000, printedPrice: 350 }
];

const THEME_CATEGORIES = [
  {
    id: 'disney',
    name: { ar: 'شخصيات ديزني', en: 'Disney Characters' },
    themes: [
      { id: 'mickey_minnie', name: { ar: 'ميكي وميني', en: 'Mickey & Minnie' } },
      { id: 'frozen_elsa', name: { ar: 'فروزن - إلسا', en: 'Frozen / Elsa' } },
      { id: 'cars', name: { ar: 'عربيات كارز', en: 'Cars' } },
      { id: 'winnie_pooh', name: { ar: 'ويني ذا بوه', en: 'Winnie the Pooh' } },
      { id: 'toy_story', name: { ar: 'توي ستوري', en: 'Toy Story' } },
      { id: 'lion_king', name: { ar: 'الأسد الملك', en: 'Lion King' } }
    ]
  },
  {
    id: 'animals',
    name: { ar: 'أشكال الحيوانات', en: 'Animals' },
    themes: [
      { id: 'safari', name: { ar: 'سفاري', en: 'Safari' } },
      { id: 'jungle', name: { ar: 'الغابة', en: 'Jungle' } },
      { id: 'farm', name: { ar: 'المزرعة', en: 'Farm' } },
      { id: 'ocean', name: { ar: 'كائنات بحرية', en: 'Ocean' } },
      { id: 'dinosaurs_animals', name: { ar: 'ديناصورات', en: 'Dinosaurs' } },
      { id: 'cats_dogs', name: { ar: 'قطط وكلاب', en: 'Cats & Dogs' } },
      { id: 'cute_bunny', name: { ar: 'أرنوب كيوت', en: 'Cute Bunny' } }
    ]
  },
  {
    id: 'random',
    name: { ar: 'متنوع', en: 'Random' },
    themes: [
      { id: 'astronaut', name: { ar: 'رائد فضاء', en: 'Astronaut' } },
      { id: 'cute_girl', name: { ar: 'كيوت جيرل', en: 'Cute Girl' } },
      { id: 'cute_boy', name: { ar: 'كيوت بوي', en: 'Cute Boy' } },
      { id: 'cocomelon', name: { ar: 'كوكوميلون', en: 'Cocomelon' } },
      { id: 'cat', name: { ar: 'قطة', en: 'Cat' } },
      { id: 'dog', name: { ar: 'كلب', en: 'Dog' } },
      { id: 'safari_animals', name: { ar: 'سفاري أنيمالز', en: 'Safari Animals' } },
      { id: 'dinosaurs', name: { ar: 'ديناصورات', en: 'Dinosaurs' } },
      { id: 'strawberry_girl', name: { ar: 'ستروبري جيرل', en: 'Strawberry Girl' } },
      { id: 'unicorn_rainbow', name: { ar: 'يونيكورن وقوس قزح', en: 'Unicorn & Rainbow' } },
      { id: 'superheroes', name: { ar: 'سوبر هيرو', en: 'Superheroes' } },
      { id: 'princess_castle', name: { ar: 'أميرة وقلعة', en: 'Princess Castle' } },
      { id: 'space_planets', name: { ar: 'الفضاء والكواكب', en: 'Space & Planets' } },
      { id: 'mermaid', name: { ar: 'حورية البحر', en: 'Mermaid' } },
      { id: 'ballerina', name: { ar: 'باليرينا', en: 'Ballerina' } },
      { id: 'construction_trucks', name: { ar: 'عربيات ورش', en: 'Construction Trucks' } }
    ]
  }
];

const BOARD_COLORS = [
  { id: 'beige', hex: '#e8dcc8', name: { ar: 'بيج', en: 'Beige' } },
  { id: 'baby_blue', hex: '#bfe1f2', name: { ar: 'بيبي بلو', en: 'Baby Blue' } },
  { id: 'baby_pink', hex: '#f7d3e3', name: { ar: 'بيبي بينك', en: 'Baby Pink' } },
  { id: 'printed', hex: 'linear-gradient(135deg,#7c3fd1,#ff5da2)', name: { ar: 'لوحة مطبوعة مخصصة', en: 'Custom Printed Design' }, isPrinted: true }
];

const CARTOON_ADDON_PRICE = 50;
