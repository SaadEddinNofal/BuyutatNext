import { readFileSync, writeFileSync } from 'node:fs';
for (const locale of ['ar', 'en']) {
  const file = `src/messages/${locale}.json`,
    m = JSON.parse(readFileSync(file, 'utf8')),
    ar = locale === 'ar';
  m.meta = {
    title: ar
      ? 'بيوتات | افتح الباب إلى مساحتك القادمة'
      : 'Buyutat | A new perspective on your next space',
    description: ar
      ? 'تعرّف على بيوتات من خلال رحلة داخل منزل تفاعلي، ثم استكشف إعلانات العقارات السكنية والتجارية للبيع والإيجار عبر المنصة.'
      : 'Step inside Buyutat. Discover the brand through an interactive home, then explore residential and commercial property listings for sale and rent on the existing platform.',
  };
  Object.assign(m.hero, {
    eyebrow: ar ? 'بيوتات / بيتٌ يحكي عنّا' : 'BUYUTAT / A HOME THAT TELLS OUR STORY',
    headline: ar ? 'افتح الباب.\nواكتشف بيوتات.' : 'Step inside.\nFind your next chapter.',
    description: ar
      ? 'كل غرفة تكشف فكرة. وكل خطوة تقرّبك من مساحتك القادمة. أهلاً بك في بيت بيوتات.'
      : 'Every room reveals a new perspective. Every step brings your next space a little closer. Welcome to the Buyutat house.',
    secondary: ar ? 'ادخل البيت' : 'Enter the house',
    scroll: ar ? 'مرّر للدخول' : 'Scroll to enter',
    location: ar ? 'مساحة. فكرة. بداية.' : 'SPACE. POSSIBILITY. BEGINNING.',
    caption: ar ? 'رحلة في بيت واحد. آفاق أبعد.' : 'One home. Many possibilities.',
    bottomTitle: ar ? 'المكان المناسب يبدأ بفكرة.' : 'The right space starts with a possibility.',
    bottomText: ar ? 'دعنا نكتشفها معاً.' : 'Let’s discover yours together.',
  });
  m.about.description = ar
    ? 'بيوتات منصة لاكتشاف العقارات، تجمع أدوات البحث وتفاصيل الإعلانات والتواصل مع المعلنين، لتبدأ رحلتك من صورة أوضح.'
    : 'Buyutat brings property discovery, listing details and advertiser contact together, helping your search begin with a clearer picture.';
  m.about.caption = ar ? 'مساحة للتعرّف. وبداية لاكتشاف أكثر.' : 'A little room to get acquainted.';
  m.features.items[0].text = ar
    ? 'ابدأ بالمنطقة التي تهمّك، ثم تصفّح الإعلانات المتاحة واستخدم أدوات البحث لتضييق الخيارات.'
    : 'Start with a location that interests you, then explore current listings and refine your search.';
  Object.assign(m.damascus, {
    eyebrow: ar ? 'إطلالة على احتمالات جديدة' : 'A WINDOW ON POSSIBILITY',
    title: ar ? 'خارج الجدران،\nتبدأ الاحتمالات.' : 'Beyond these walls,\npossibility awaits.',
    subtitle: ar ? 'مكان للسكن. مساحة للعمل.' : 'A place to live. Space to build.',
    description: ar
      ? 'لكل شخص علاقة مختلفة بالمكان: حيّ مألوف، مساحة للعمل، أو بداية جديدة. اكتشف ما هو معروض على المنصة، واختر تفاصيل رحلتك بنفسك.'
      : 'A familiar neighbourhood, a place for your business, a fresh beginning. Explore what is currently advertised on the platform and decide which details matter to you.',
    label: ar ? 'نقطة الانطلاق' : 'YOUR STARTING POINT',
    market: ar ? 'الخيارات الموجودة على المنصة' : 'Current platform listings',
    cta: ar ? 'اكتشف الخيارات' : 'Explore the possibilities',
  });
  m.faq.items[1] = {
    q: ar ? 'كيف أبحث بحسب المنطقة؟' : 'How do I search by location?',
    a: ar
      ? 'اختر المنطقة التي تهمّك من أدوات البحث على buyutat.com، ثم راجع الإعلانات المتاحة حالياً وتواصل مع المعلن للتأكد من التفاصيل.'
      : 'Choose a location using the search tools on buyutat.com, review the current listings and contact the advertiser to confirm the details.',
  };
  m.contact.description = ar
    ? 'خطوتك التالية تبدأ من هنا. استكشف إعلانات العقارات وتعرّف على تفاصيل المساحة التي تهمّك.'
    : 'Your next step starts here. Explore property listings and take a closer look at a space that interests you.';
  m.contact.footerText = ar
    ? 'بيوتات — مساحة لاكتشاف العقارات وبدء حكايتك القادمة.'
    : 'Buyutat — a new perspective on your next space.';
  m.house = {
    label: ar ? 'رحلة داخل بيت بيوتات' : 'The Buyutat house journey',
    room: ar ? 'الغرفة' : 'ROOM',
    of: ar ? 'من' : 'OF',
    next: ar ? 'الغرفة التالية' : 'Next room',
    previous: ar ? 'الغرفة السابقة' : 'Previous room',
    simple: ar ? 'العرض المبسّط' : 'Simple view',
    immersive: ar ? 'العودة إلى البيت التفاعلي' : 'Enter the immersive house',
    map: ar ? 'دليل الغرف' : 'Room guide',
    closeMap: ar ? 'إغلاق دليل الغرف' : 'Close room guide',
    loading: ar ? 'نفتح لك أبواب البيت…' : 'Opening the house…',
    hint: ar ? 'السكرول يحرّك رحلتك داخل البيت' : 'Scroll to move through the house',
    keyboard: ar
      ? 'يمكنك أيضاً اختيار غرفة من الدليل أو استخدام أزرار التنقل.'
      : 'You can also choose a room from the guide or use the navigation buttons.',
    fallback: ar
      ? 'العرض المبسّط متاح لك. المحتوى نفسه، بخطوات أكثر هدوءاً.'
      : 'A simpler view is available, with the same content at a gentler pace.',
    concept: ar
      ? 'بيت افتراضي للتعريف ببيوتات، وليس عقاراً معروضاً للبيع.'
      : 'A virtual home introducing Buyutat, not a property offered for sale.',
    rooms: ar
      ? [
          'المدخل',
          'غرفة المعيشة',
          'معرض الإمكانات',
          'الحديقة الشتوية',
          'غرفة التخطيط',
          'غرفة العرض',
          'المكتبة',
          'الشرفة',
        ]
      : [
          'The entrance',
          'The living room',
          'The gallery',
          'The winter garden',
          'The study',
          'The screening room',
          'The library',
          'The terrace',
        ],
    roomNotes: ar
      ? [
          'افتح الباب إلى حكاية جديدة',
          'تعرّف علينا عن قرب',
          'اكتشف ما تمنحك المنصة',
          'امنح احتمالاتك إطلالة',
          'ارسم خطوتك القادمة',
          'شاهد المنصة كما هي',
          'توقّف عند ما يهمّك',
          'لنفتح باب الحديث',
        ]
      : [
          'Open the door to a new chapter',
          'A little room to get acquainted',
          'Discover what the platform offers',
          'Give possibility a new perspective',
          'Plan your next move',
          'See the real platform in action',
          'Make room for your questions',
          'Let’s open a conversation',
        ],
  };
  writeFileSync(file, JSON.stringify(m, null, 2) + '\n');
}
