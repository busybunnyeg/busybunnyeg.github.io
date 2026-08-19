/* Busy Bunny — bilingual dictionary. Default language is Arabic. */

const I18N = {
  ar: {
    'nav.home': 'الرئيسية',
    'nav.busyboard': 'بيزي بورد',
    'nav.catalog': 'الكتالوج',
    'nav.contact': 'تواصل معنا',
    'brand.tagline': 'العب . اتعلم . اكبر',

    'hero.title1': 'مرحبًا بيك في',
    'hero.title2': 'بيزي بني',
    'hero.subtitle': 'بورد الأنشطة اللي بيخلي طفلك يتعلم و هو بيلعب — صممي البورد بالمقاس واللون والألعاب اللي تحبيها بالظبط.',
    'hero.cta.design': 'صممي بورد طفلك',
    'hero.cta.catalog': 'شوفي الكتالوج',

    'categories.title': 'اختاري الفئة',
    'categories.subtitle': 'كل احتياجات طفلك في مكان واحد',
    'cat.busyboard.name': 'بيزي بورد',
    'cat.busyboard.desc': 'بورد أنشطة متكامل تختاري مقاسه وألعابه',
    'cat.busyhouse.name': 'بيزي هاوس',
    'cat.busyhouse.desc': 'بيت أنشطة بأشكال وألعاب متنوعة',
    'cat.babywalker.name': 'ووكر الأطفال',
    'cat.babywalker.desc': 'ووكر آمن ومناسب لمراحل المشي',
    'cat.routineboard.name': 'روتين بورد',
    'cat.routineboard.desc': 'لوحة روتين يومي تساعد طفلك ينظم يومه',
    'cat.other.name': 'منتجات تانية',
    'cat.other.desc': 'أفكار وهدايا تعليمية تانية',
    'cat.tag.customize': 'تخصيص كامل',
    'cat.tag.soon': 'تواصلي معانا للطلب',

    'footer.delivery': '🚚 التوصيل لكل محافظات مصر',
    'footer.rights': 'جميع الحقوق محفوظة',
    'footer.whatsapp': 'تواصلي معانا واتساب',

    'catalog.title': 'كتالوج الأنشطة',
    'catalog.subtitle': 'خصصي بورد طفلك — اختاري الأنشطة اللي تحبيها',
    'catalog.tryme': 'جربني',
    'catalog.cta.title': 'عجبك الكتالوج؟',
    'catalog.cta.desc': 'يلا نبدأ نصمم بورد طفلك دلوقتي بنفس الأنشطة دي',
    'catalog.cta.button': 'ابدأي التخصيص',

    'modal.skill': 'المهارة اللي بتنميها اللعبة',
    'modal.skill.text': 'بتساعد طفلك يتعلم من خلال اللمس والتجربة الحقيقية 🎯',

    'cfg.title': 'صممي بورد طفلك',
    'cfg.subtitle': 'اتبعي الخطوات وسعر البورد هيظهرلك أول ما تختاري الألعاب',

    'cfg.step1.title': 'اختاري المقاس',
    'cfg.step1.sub': 'كل مقاس بييجي بعدد ألعاب مختلف',
    'cfg.slots': 'حتى {n} لعبة',
    'cfg.bestvalue': 'الأكثر طلبًا',
    'cfg.pertoy': 'حوالي {n} ج / لعبة',

    'cfg.step2.title': 'اختاري الألعاب',
    'cfg.step2.sub': 'اختاري من الكتالوج — الأنشطة المتقدمة (سكشن 4) بيضيفوا شوية على السعر',
    'cfg.selected': 'تم اختيار {n} من {max} لعبة',
    'cfg.smallnote': 'المقاس الصغير بياخد ألعاب أقل عشان المساحة، وبعض الألعاب مش متاحة فيه.',
    'cfg.pairnote': '(اختاري واحدة بس)',

    'cfg.step3.title': 'اسم الطفل',
    'cfg.step3.sub': 'مجانًا 🎁 هيتكتب على البورد بالاسم اللي هتكتبيه',
    'cfg.name.placeholder': 'اكتبي اسم الطفل هنا',
    'cfg.name.lang': 'عايزة الاسم يتكتب بـ',
    'cfg.name.ar': 'عربي',
    'cfg.name.en': 'إنجليزي',

    'cfg.step4.title': 'اختاري الثيم',
    'cfg.step4.sub': 'شكل الرسومات والألوان اللي هتظهر على البورد',

    'cfg.step5.title': 'Your Kid in Cartoon World',
    'cfg.step5.sub': 'حوّلي صورة طفلك لشخصية كرتونية كيوت على البورد',
    'cfg.step5.price': '+ 50 جنيه',

    'cfg.step6.title': 'لون البورد',
    'cfg.step6.sub': 'اختاري لون جاهز أو اطلبي تصميم مطبوع مخصص',
    'cfg.color.printed.note': 'اكتبي هنا وصف التصميم اللي في بالك',
    'cfg.color.printed.placeholder': 'مثال: ألوان باستيل مع غيوم ونجوم...',
    'cfg.color.printed.price': '+ {n} جنيه لمقاس البورد ده',

    'cfg.summary.title': 'ملخص السعر',
    'cfg.summary.empty': 'اختاري الألعاب الأول عشان يظهرلك السعر ✨',
    'cfg.summary.base': 'سعر المقاس الأساسي',
    'cfg.summary.advanced': 'إضافة الأنشطة المتقدمة',
    'cfg.summary.cartoon': 'Your Kid in Cartoon World',
    'cfg.summary.printed': 'تصميم مطبوع مخصص',
    'cfg.summary.total': 'الإجمالي',
    'cfg.summary.currency': 'ج.م',

    'cfg.delivery.title': '🚚 التوصيل',
    'cfg.delivery.text': 'بنوصّل لكل محافظات مصر خلال 15 يوم أو أقل.',

    'cfg.deposit.title': '💌 خطوة العربون',
    'cfg.deposit.text': 'بعد إرسال طلبك، فريقنا هيبعتلك رسالة واتساب فيها مبلغ العربون المطلوب لتأكيد الطلب — الطلب من غير عربون بيتلغي تلقائيًا.',

    'cfg.contact.title': 'بياناتك عشان نتواصل معاكي',
    'cfg.contact.name': 'الاسم بالكامل',
    'cfg.contact.name.placeholder': 'اكتبي اسمك',
    'cfg.contact.phone1': 'رقم تليفون (1)',
    'cfg.contact.phone2': 'رقم تليفون (2) — اختياري',
    'cfg.contact.address': 'العنوان بالتفصيل',
    'cfg.contact.address.placeholder': 'المحافظة، المنطقة، الشارع...',
    'cfg.contact.notes': 'ملاحظات إضافية',
    'cfg.contact.notes.placeholder': 'أي حاجة تانية عايزة تقوليها لينا',
    'cfg.contact.submit': 'إرسال الطلب عبر واتساب',
    'cfg.contact.required': 'من فضلك املي المقاس، الاسم، ورقم تليفون على الأقل',

    'wa.order.title': 'طلب بيزي بورد جديد',
    'wa.order.size': 'المقاس',
    'wa.order.toys': 'الألعاب المختارة',
    'wa.order.childname': 'اسم الطفل',
    'wa.order.theme': 'الثيم',
    'wa.order.cartoon': 'Your Kid in Cartoon World',
    'wa.order.color': 'اللون',
    'wa.order.printednote': 'وصف التصميم المطبوع',
    'wa.order.total': 'السعر الإجمالي',
    'wa.order.name': 'الاسم',
    'wa.order.phone1': 'تليفون 1',
    'wa.order.phone2': 'تليفون 2',
    'wa.order.address': 'العنوان',
    'wa.order.notes': 'ملاحظات',

    'placeholder.cta': 'تواصلي معانا على واتساب للطلب',
    'placeholder.busyhouse.title': 'بيزي هاوس',
    'placeholder.busyhouse.desc': 'بيت أنشطة خشبي بمقاسات وألعاب متنوعة — تخصيص كامل قريبًا على الموقع، ولحد ما نضيفه تقدري تطلبي وتحددي طلبك معانا مباشرة على واتساب.',
    'placeholder.babywalker.title': 'ووكر الأطفال',
    'placeholder.babywalker.desc': 'ووكر آمن ومريح لمراحل المشي الأولى بتصميمات وألوان مختلفة.',
    'placeholder.routineboard.title': 'روتين بورد',
    'placeholder.routineboard.desc': 'لوحة تساعد طفلك يتابع روتينه اليومي بطريقة ممتعة ومحفزة.',
    'placeholder.other.title': 'منتجات تانية',
    'placeholder.other.desc': 'عندنا أفكار وهدايا تعليمية تانية — احكيلنا عايزة إيه وهنساعدك نجهزهولك.',

    'catalog.section.opening_closing.tab': 'الفتح والغلق',
    'catalog.section.fine_motor.tab': 'الحركة الدقيقة',
    'catalog.section.sensory.tab': 'الحواس واللمس',
    'catalog.section.advanced.tab': 'أنشطة متقدمة'
  },

  en: {
    'nav.home': 'Home',
    'nav.busyboard': 'Busy Board',
    'nav.catalog': 'Catalog',
    'nav.contact': 'Contact',
    'brand.tagline': 'Play . Learn . Grow',

    'hero.title1': 'Welcome to',
    'hero.title2': 'Busy Bunny',
    'hero.subtitle': 'The activity board that turns playtime into learning time — design it with the exact size, color and toys your child will love.',
    'hero.cta.design': 'Design Your Board',
    'hero.cta.catalog': 'View Catalog',

    'categories.title': 'Choose a Category',
    'categories.subtitle': 'Everything your child needs, in one place',
    'cat.busyboard.name': 'Busy Board',
    'cat.busyboard.desc': 'A full activity board you customize size & toys for',
    'cat.busyhouse.name': 'Busy House',
    'cat.busyhouse.desc': 'An activity house with a variety of shapes & toys',
    'cat.babywalker.name': 'Baby Walker',
    'cat.babywalker.desc': 'A safe walker for early walking stages',
    'cat.routineboard.name': 'Routine Board',
    'cat.routineboard.desc': 'A daily routine board to help your child stay organized',
    'cat.other.name': 'Other Products',
    'cat.other.desc': 'More educational ideas & gifts',
    'cat.tag.customize': 'Full Customization',
    'cat.tag.soon': 'Message us to order',

    'footer.delivery': '🚚 Delivering to every governorate in Egypt',
    'footer.rights': 'All rights reserved',
    'footer.whatsapp': 'Chat with us on WhatsApp',

    'catalog.title': 'Activity Catalog',
    'catalog.subtitle': 'Customize your child\'s board — pick the activities you love',
    'catalog.tryme': 'Try Me',
    'catalog.cta.title': 'Loved the catalog?',
    'catalog.cta.desc': 'Let\'s start designing your child\'s board with these very activities',
    'catalog.cta.button': 'Start Customizing',

    'modal.skill': 'Skill this toy builds',
    'modal.skill.text': 'Helps your child learn through touch and real hands-on play 🎯',

    'cfg.title': 'Design Your Child\'s Board',
    'cfg.subtitle': 'Follow the steps — the price appears as soon as you pick toys',

    'cfg.step1.title': 'Choose the Size',
    'cfg.step1.sub': 'Each size comes with a different number of toy slots',
    'cfg.slots': 'Up to {n} toys',
    'cfg.bestvalue': 'Best Value',
    'cfg.pertoy': '~{n} EGP / toy',

    'cfg.step2.title': 'Pick the Toys',
    'cfg.step2.sub': 'Choose from the catalog — Advanced Activities (section 4) add a bit to the price',
    'cfg.selected': '{n} of {max} toys selected',
    'cfg.smallnote': 'The Small size fits fewer toys, and a few toys aren\'t available on it.',
    'cfg.pairnote': '(pick only one)',

    'cfg.step3.title': 'Child\'s Name',
    'cfg.step3.sub': 'Free 🎁 written on the board exactly as you type it',
    'cfg.name.placeholder': 'Type the child\'s name here',
    'cfg.name.lang': 'Write the name in',
    'cfg.name.ar': 'Arabic',
    'cfg.name.en': 'English',

    'cfg.step4.title': 'Choose the Theme',
    'cfg.step4.sub': 'The artwork & colors that will appear on the board',

    'cfg.step5.title': 'Your Kid in Cartoon World',
    'cfg.step5.sub': 'Turn your child\'s photo into a cute cartoon character on the board',
    'cfg.step5.price': '+ 50 EGP',

    'cfg.step6.title': 'Board Color',
    'cfg.step6.sub': 'Pick a ready color, or request a fully custom printed design',
    'cfg.color.printed.note': 'Describe the design you have in mind',
    'cfg.color.printed.placeholder': 'e.g. pastel colors with clouds and stars...',
    'cfg.color.printed.price': '+ {n} EGP for this board size',

    'cfg.summary.title': 'Price Summary',
    'cfg.summary.empty': 'Pick your toys first to see the price ✨',
    'cfg.summary.base': 'Base size price',
    'cfg.summary.advanced': 'Advanced activities add-on',
    'cfg.summary.cartoon': 'Your Kid in Cartoon World',
    'cfg.summary.printed': 'Custom printed design',
    'cfg.summary.total': 'Total',
    'cfg.summary.currency': 'EGP',

    'cfg.delivery.title': '🚚 Delivery',
    'cfg.delivery.text': 'We deliver to every governorate in Egypt within 15 days or less.',

    'cfg.deposit.title': '💌 Deposit Step',
    'cfg.deposit.text': 'After you send your order, our team will message you on WhatsApp with the deposit amount needed to confirm it — orders without a deposit get cancelled automatically.',

    'cfg.contact.title': 'Your Details',
    'cfg.contact.name': 'Full Name',
    'cfg.contact.name.placeholder': 'Your name',
    'cfg.contact.phone1': 'Phone Number (1)',
    'cfg.contact.phone2': 'Phone Number (2) — optional',
    'cfg.contact.address': 'Full Address',
    'cfg.contact.address.placeholder': 'Governorate, area, street...',
    'cfg.contact.notes': 'Extra Notes',
    'cfg.contact.notes.placeholder': 'Anything else you\'d like to tell us',
    'cfg.contact.submit': 'Send Order via WhatsApp',
    'cfg.contact.required': 'Please fill in at least the size, name and a phone number',

    'wa.order.title': 'New Busy Board Order',
    'wa.order.size': 'Size',
    'wa.order.toys': 'Selected Toys',
    'wa.order.childname': 'Child\'s Name',
    'wa.order.theme': 'Theme',
    'wa.order.cartoon': 'Your Kid in Cartoon World',
    'wa.order.color': 'Color',
    'wa.order.printednote': 'Printed Design Notes',
    'wa.order.total': 'Total Price',
    'wa.order.name': 'Name',
    'wa.order.phone1': 'Phone 1',
    'wa.order.phone2': 'Phone 2',
    'wa.order.address': 'Address',
    'wa.order.notes': 'Notes',

    'placeholder.cta': 'Message us on WhatsApp to order',
    'placeholder.busyhouse.title': 'Busy House',
    'placeholder.busyhouse.desc': 'A wooden activity house with a variety of shapes & toys — full online customization is coming soon. Until then, message us directly on WhatsApp to place your order.',
    'placeholder.babywalker.title': 'Baby Walker',
    'placeholder.babywalker.desc': 'A safe, comfortable walker for the first walking stages, in different designs & colors.',
    'placeholder.routineboard.title': 'Routine Board',
    'placeholder.routineboard.desc': 'A board that helps your child follow their daily routine in a fun, motivating way.',
    'placeholder.other.title': 'Other Products',
    'placeholder.other.desc': 'We have more educational ideas & gifts — tell us what you\'re looking for and we\'ll help.',

    'catalog.section.opening_closing.tab': 'Opening & Closing',
    'catalog.section.fine_motor.tab': 'Fine Motor',
    'catalog.section.sensory.tab': 'Sensory & Touch',
    'catalog.section.advanced.tab': 'Advanced'
  }
};

function t(key, vars) {
  const lang = document.documentElement.lang === 'en' ? 'en' : 'ar';
  let str = (I18N[lang] && I18N[lang][key]) || key;
  if (vars) {
    Object.keys(vars).forEach(k => { str = str.replace(`{${k}}`, vars[k]); });
  }
  return str;
}

function applyI18n(root) {
  const scope = root || document;
  scope.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  scope.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
  });
}

function setLang(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  localStorage.setItem('bb_lang', lang);
  applyI18n(document);
  document.querySelectorAll('.lang-toggle button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  document.dispatchEvent(new CustomEvent('bb:langchange', { detail: { lang } }));
}

function initLang() {
  const saved = localStorage.getItem('bb_lang') || 'ar';
  setLang(saved);
  document.querySelectorAll('.lang-toggle button').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });
}

document.addEventListener('DOMContentLoaded', initLang);
