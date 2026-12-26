// النصوص الإنجليزية. اليسار هو النص العربي كما يظهر في الصفحة، واليمين ترجمته.
(() => {
  const EN = {
    'الريلز': 'Reels',
    'الصور': 'Photos',
    'عرض كبير': 'Large view',
    'إغلاق': 'Close',
    'التالي': 'Next',
    'السابق': 'Previous',
    'شاهده على إنستغرام': 'Watch on Instagram',
    'ماكينات القص وتلزيق الحواف والتثقيب في المركز': 'Cutting, edge banding and drilling machines at the centre',
    'فيلا كاملة': 'A whole villa',
    'تصميم وتنفيذ من IDEA DESIGN، من الصالة إلى المطبخ.': 'Designed and built by IDEA DESIGN, from the salon to the kitchen.',
    'مقهى من تصميمنا وتنفيذنا.': 'A coffee house we designed and built.',
    'خزانة الملابس': 'Wardrobe',
    'إنارة مخفية، وأبواب زجاج سميكة تفتح بسلاسة.': 'Hidden lighting, and thick glass doors that open smoothly.',
    'دوبلكس': 'Duplex',
    'من البلاط والأسقف إلى الأثاث، والخشب من مصنعنا.': 'From tiles and ceilings to furniture, with wood from our own factory.',
    'بنك الجزيرة': 'Bank AlJazira',
    'تنفيذ في المملكة العربية السعودية.': 'Built in Saudi Arabia.',
    'ألوان هادئة مستوحاة من زهر الساكورا.': 'Calm colours inspired by sakura blossom.',
    'المعيشة والبار': 'Living room and bar',
    'خشب غامق ورفوف يضيئها الجدار.': 'Dark wood, and shelves lit from the wall.',
    'ألواح كلاسيكية وخطوط ضوء حديثة.': 'Classic panelling and modern lines of light.',
    'جدار رخام، وخزائن سوداء، وسفرة بجانب الدرج.': 'A marble wall, black cabinets, and dining beside the stairs.',
    'غرفة نوم وتسريحة': 'Bedroom and vanity',
    'إضاءة مخفية وتفاصيل خشب دافئة.': 'Hidden lighting and warm wood details.',
    'خشب دافئ وضوء ناعم.': 'Warm wood and soft light.',
    'أحياء عمّان': 'Neighbourhoods of Amman',
    'تصوّر: لو كانت أحياء عمّان غرف جلوس.': 'Concept: if Amman’s neighbourhoods were living rooms.',
    'IDEA DESIGN | تصميم داخلي وخارجي وتصنيع أخشاب في عمّان': 'IDEA DESIGN | Interior and exterior design, wood manufacturing in Amman',
    'تصميم داخلي وخارجي للبيوت والمكاتب والمحلات، ومركز قص وتصنيع أخشاب للمطابخ والخزائن. البيادر، المنطقة الصناعية.': 'Interior and exterior design for homes, offices and shops, with a wood cutting and manufacturing centre for kitchens and cabinets. Al-Bayader, Amman.',
    'انتقل إلى المحتوى': 'Skip to content', 'IDEA DESIGN، أعلى الصفحة': 'IDEA DESIGN, top of page', 'أقسام الصفحة': 'Page sections',
    'الأعمال': 'Work', 'تصنيع الأخشاب': 'Woodwork', 'تواصل': 'Contact',
    'الإضاءة': 'Lighting', 'الوضع الداكن': 'Dark mode', 'معرض الغرف': 'Showroom', 'الغرفة التالية': 'Next room', 'الغرفة السابقة': 'Previous room', 'الصورة كاملة': 'Full photo', 'أغلق الصورة': 'Close photo',
    'الضوء جزء من التصميم': 'Light is part of the design', 'جلسة بجدار رخام وخزائن زجاج سوداء مضاءة': 'Living area with a marble wall and lit black glass cabinets',
    'جدار التلفزيون': 'TV wall', 'المكتب': 'Office', 'ركن القهوة': 'Coffee corner',
    'تصوّر لصالة في عبدون: ترافرتين حول الموقد، وخشب غامق، ورفوف مضاءة من الداخل.': 'Concept for a salon in Abdoun: travertine around the fireplace, dark wood and shelves lit from within.',
    'رخام أسود من السطح إلى الأرض، وخزائن زجاج داكن تضيء رفوفها.': 'Black marble from worktop to floor, and dark glass cabinets with lit shelves.',
    'ألواح كلاسيكية، وخطّا ضوء في السقف يقودانك إلى الباب.': 'Classic panelling, and two lines of light that lead you to the door.',
    'طيور وأغصان داخل إطارات برونزية، وتنجيد يكمل إلى أعلى الجدار.': 'Birds and branches in bronze frames, with upholstery that continues up the wall.',
    'زجاج مدخّن بإطار أسود. ترى القطعة قبل أن تفتح الباب.': 'Smoked glass in black frames. You see the piece before you open the door.',
    'طاولة مشتركة طويلة، وخشب يهدّئ الرمادي.': 'A long shared desk, and wood that softens the grey.',
    'ركن قهوة في المكتب تضيئه الرفوف وحدها.': 'An office coffee corner lit only by its shelves.',
    'جولة داخل غرف من تصميمنا': 'A walk through rooms we designed',
    'نصمّم الغرفة، ونصنّع خشبها': 'We design it. We build it.',
    'تصميم داخلي وخارجي، ومركز تصنيع أخشاب في البيادر.': 'Interior and exterior design, with our own wood manufacturing centre in Al-Bayader, Amman.',
    'أخبرنا عن مشروعك': 'Tell us about your project',
    'ادخل المعرض': 'Enter the gallery',
    'خشب وحجر ونار، في رسم واحد': 'Wood, stone and fire in one drawing',
    'الترافرتين حول الموقد، والرفوف في عمق الجدار، والشباك على الجبل. كلها تُرسم معًا.': 'Travertine around the fireplace, shelves set into the wall, a window on the hill. We draw them together.',
    'والضوء جزء من التصميم': 'Light is part of the design',
    'جرّب المفتاح: لكل طبقة في الغرفة ضوؤها.': 'Try the switch. Each layer of the room has its own light.',
    'أضواء الغرفة': 'Room lights', 'السقف': 'Ceiling', 'الخزائن': 'Cabinets', 'الرخام': 'Marble',
    'ماذا نصمّم': 'What we design',
    'نصمّم البيوت والمحلات والمكاتب والمنشآت الصناعية، من الداخل والخارج. ننسّق المواقع، ونرسم الأثاث على مقاس المكان.': 'We design homes, shops, offices and industrial buildings, inside and out. We landscape the site and draw furniture to fit the space.',
    'ادخل البيت': 'Come inside',
    'اختر غرفة لتضيئها. البيت هنا مثال يجمع غرفًا من مشاريع مختلفة.': 'Pick a room to light it. This home is an example that brings together rooms from different projects.',
    'مخطط الغرف': 'Floor plan', 'ارجع إلى مخطط الغرف': 'Back to the floor plan',
    'الصالة': 'Salon', 'المعيشة': 'Living', 'السفرة': 'Dining', 'المطبخ': 'Kitchen', 'الممر': 'Hallway', 'غرفة النوم': 'Bedroom', 'غرفة الملابس': 'Dressing room', 'الملابس': 'Closet', 'الحمّام': 'Bath', 'غرفة الأطفال': 'Kids’ room', 'الأطفال': 'Kids',
    'صالة بجدار ترافرتين وموقد ورفوف خشب مضاءة تطل على بيوت الجبل وقت الغروب': 'Salon with a travertine wall, fireplace and lit wooden shelves, overlooking hillside houses at dusk',
    'تصوّر لصالة في عبدون. ترافرتين حول الموقد وخشب غامق، ورفوف يخرج ضوؤها من الداخل بلون أضواء الجبل المقابل.': 'Concept for a salon in Abdoun. Travertine around the fireplace, dark wood, and shelves lit from within in the colour of the lights on the opposite hill.',
    'جدار تلفزيون من الخشب بحواف مدوّرة وخط ضوء عمودي بجانب الرفوف': 'Wooden TV wall with rounded edges and a vertical line of light beside the shelves',
    'جدار خشب بحواف مدوّرة، يخرج الضوء من خلفه ومن بين رفوفه.': 'A wooden wall with rounded edges, lit from behind and between its shelves.',
    'شرائح خشب عمودية تفصل المدخل عن غرفة المعيشة': 'Vertical wooden slats separating the entrance from the living room',
    'شرائح خشب تفصل المدخل عن الجلسة وتبقي النظر مفتوحًا.': 'Wooden slats separate the entrance from the seating and keep the view open.',
    'طاولة رخام بعروق خمرية وكراسٍ خضراء وخمرية تحت ثريا نحاسية اللون': 'Marble table with burgundy veins, green and burgundy chairs under a copper-coloured chandelier',
    'عروق الرخام خمرية، فأخذت الكراسي لونها منها.': 'The marble has burgundy veins, so the chairs took their colour from it.',
    'مطبخ من الخشب والرخام الأسود بخزائن زجاج داكن مضاءة': 'Kitchen in wood and black marble with lit dark-glass cabinets',
    'الرخام الأسود ينزل من السطح إلى الأرض، والخزائن العليا زجاج داكن تضيء رفوفه.': 'Black marble runs from the worktop down to the floor. The upper cabinets are dark glass with lit shelves.',
    'خزائن مطبخ بيضاء لامعة وعمود زجاج مضاء': 'Glossy white kitchen cabinets and a lit glass column',
    'أبيض لامع ينتهي بعمود زجاج مضاء.': 'Glossy white, ending in a lit glass column.',
    'ممر بألواح جدارية كلاسيكية وخطي ضوء في السقف': 'Hallway with classic wall panelling and two lines of light in the ceiling',
    'ألواح كلاسيكية على الجانبين وخطّا ضوء في السقف يقودانك إلى الباب.': 'Classic panelling on both sides, and two lines of light in the ceiling that lead you to the door.',
    'غرفة نوم بظهر سرير منجّد وورق جدران بطيور وأغصان مزهرة': 'Bedroom with an upholstered headboard and wallpaper of birds and flowering branches',
    'طيور وأغصان داخل إطارات برونزية، وتنجيد يكمل من ظهر السرير إلى أعلى الجدار.': 'Birds and branches in bronze frames, with upholstery that continues from the headboard up the wall.',
    'ظهر سرير عريض بإضاءة مخفية وجدار برسومات سوداء': 'Wide headboard with hidden lighting and a wall with black drawings',
    'ظهر سرير بعرض الجدار، والضوء مخفي فوق حافته.': 'A headboard as wide as the wall, with light hidden above its edge.',
    'خزانة ملابس زاوية بأبواب زجاج مدخّن وخشب مضاء من الداخل': 'Corner wardrobe with smoked-glass doors and wood lit from inside',
    'خزانة زاوية بأبواب زجاج مدخّن وخشب مضاء من الداخل': 'Corner wardrobe with smoked-glass doors and wood lit from inside',
    'زجاج مدخّن بإطار أسود وخطوط ضوء عمودية في الداخل. ترى القطعة قبل أن تفتح الباب.': 'Smoked glass in black frames, with vertical lines of light inside. You see the piece before you open the door.',
    'حمّام بمرآة مضاءة من الخلف ومغسلة معلّقة فوق رف خشب': 'Bathroom with a backlit mirror and a floating basin above a wooden shelf',
    'المرآة يحيطها الضوء، والمغسلة معلّقة فوق رف خشب.': 'Light surrounds the mirror, and the basin floats above a wooden shelf.',
    'غرفة أطفال بسرير مبطّن ورفوف ألعاب ودب كبير': 'Kids’ room with a padded bed, toy shelves and a big teddy bear',
    'بطانة ناعمة من جهتين، ورفوف مفتوحة تكفي كل الأصدقاء.': 'Soft padding on two sides, and open shelves with room for every friend.',
    'من الرسم إلى خزانة جاهزة للتركيب': 'From a drawing to a cabinet ready to install',
    'مركز خدمات أخشاب للأفراد والمقاولين والنجارين. مطابخ وخزائن ومكاتب.': 'A wood services centre for homeowners, contractors and carpenters. Kitchens, cabinets and offices.',
    'قص الألواح': 'Panel cutting', 'قص أوتوماتيكي حسب المخطط': 'Automatic cutting to the plan',
    'تلزيق الحواف': 'Edge banding', 'حافة مغلقة لكل قطعة': 'A sealed edge on every piece',
    'التثقيب وCNC': 'Drilling and CNC', 'ثقوب وفق النظام الأوروبي': 'Holes to the European system',
    'جاهزة للتركيب': 'Ready to install', 'القطع تصل مكانها وتُركّب': 'The pieces reach the site and go together',
    'اسأل عن التصنيع': 'Ask about manufacturing',
    'من أين يأتي الضوء': 'Where the light comes from', 'نبدأ بالمكان الذي سيخرج منه الضوء، ثم نبني حوله.': 'We start with the place the light will come from, then build around it.',
    'خمسة أماكن للإضاءة المخفية': 'Five places for hidden lighting',
    'خلف المرآة': 'Behind the mirror', 'داخل الخزانة': 'Inside the wardrobe', 'بين ألواح الخشب': 'Between wood panels', 'على طول السقف': 'Along the ceiling', 'فوق ظهر السرير': 'Above the headboard',
    'ضوء دافئ يحيط بمرآة حمّام': 'Warm light around a bathroom mirror', 'خطوط ضوء عمودية داخل خزانة خشب': 'Vertical lines of light inside a wooden wardrobe', 'خط ضوء عمودي بين لوحي خشب': 'A vertical line of light between two wood panels', 'خط ضوء ممتد في سقف ممر': 'A long line of light in a hallway ceiling', 'ضوء أبيض خلف حافة ظهر السرير': 'White light behind the edge of a headboard',
    'مكتب مفتوح بطاولة عمل مشتركة وكراسٍ بيج وجدار خشب': 'Open office with a shared desk, beige chairs and a wooden wall',
    'وفي المكتب، ضوء يناسب ساعات العمل': 'At the office, light that suits working hours',
    'طاولة مشتركة طويلة، وخشب يهدّئ الرمادي، وركن قهوة تضيئه الرفوف وحدها.': 'A long shared desk, wood that softens the grey, and a coffee corner lit only by its shelves.',
    'ركن قهوة في مكتب برفوف مضاءة وكرسيين عاليين': 'Office coffee corner with lit shelves and two high stools',
    'ماذا تحتاج؟': 'What do you need?', 'بيت كامل': 'Whole home', 'مطبخ': 'Kitchen', 'خزائن': 'Cabinets', 'غرفة نوم': 'Bedroom', 'مكتب': 'Office', 'محل تجاري': 'Shop', 'تصميم خارجي': 'Exterior design', 'أثاث مخصص': 'Custom furniture', 'قص وتصنيع أخشاب': 'Wood cutting and manufacturing',
    'أين وصل المشروع؟': 'How far along is the project?', 'ما زال على المخطط': 'Still on paper', 'قيد البناء': 'Under construction', 'جاهز وأريد تغييره': 'Finished, and I want to change it',
    'شيء تريدنا أن نعرفه (اختياري)': 'Anything we should know (optional)', 'مثال: الصالة معتمة طوال النهار': 'For example: the living room is dark all day',
    'رسالتك جاهزة': 'Your message is ready', 'انسخ الرسالة': 'Copy the message', 'أرسلها على واتساب': 'Send it on WhatsApp',
    'مرحبًا، أريد الاستفسار عن خدماتكم.': 'Hello, I would like to ask about your services.', 'مرحبًا، أريد الاستفسار عن': 'Hello, I would like to ask about',
    'نُسخت الرسالة. الصقها في أي محادثة.': 'Message copied. Paste it into any chat.', 'تعذّر النسخ التلقائي. النص محدّد، انسخه يدويًا.': 'Automatic copying failed. The text is selected, so copy it by hand.',
    'الهاتف': 'Phone', 'البريد': 'Email', 'الموقع': 'Address', 'تابعنا': 'Follow us', 'إنستغرام': 'Instagram', 'فيسبوك': 'Facebook',
    'تصميم داخلي وخارجي، وتصنيع أخشاب': 'Interior and exterior design, wood manufacturing'
  };
  const root = document.documentElement, ATTR = ['alt', 'aria-label', 'placeholder'], was = new WeakMap(), subs = [];
  const L = window.LANG = {
    now: root.lang === 'en' ? 'en' : 'ar',
    t: s => L.now === 'en' ? EN[s] || s : s,
    onChange: f => subs.push(f),
    set(l) {
      L.now = l; root.lang = l; // مكان العناصر ثابت باللغتين، فقط النص يتغيّر
      const title = was.get(document) || document.title; was.set(document, title); document.title = L.t(title);
      const m = document.querySelector('meta[name=description]'); if (!was.has(m)) was.set(m, m.content); m.content = L.t(was.get(m));
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let n; (n = w.nextNode());) {
        const p = n.parentElement; if (!n.nodeValue.trim() || p.closest('script,[data-lang],.by,.now,#message,#channels')) continue;
        if (!was.has(n)) was.set(n, n.nodeValue); const s = was.get(n), k = s.trim(); if (EN[k]) n.nodeValue = s.replace(k, () => L.t(k));
      }
      document.querySelectorAll('[alt],[aria-label],[placeholder]').forEach(e => {
        if (!was.has(e)) was.set(e, Object.fromEntries(ATTR.filter(a => e.hasAttribute(a)).map(a => [a, e.getAttribute(a)])));
        for (const [a, v] of Object.entries(was.get(e))) e.setAttribute(a, L.t(v));
      });
      document.querySelectorAll('button[data-lang]').forEach(b => { b.setAttribute('aria-checked', l === 'en'); });
      subs.forEach(f => f());
    }
  };
  let busy = false;
  document.querySelectorAll('button[data-lang]').forEach(b => { b.addEventListener('click', () => {
    if (busy) return;
    const l = L.now === 'en' ? 'ar' : 'en'; try { localStorage.setItem('lang', l); } catch {}
    const u = new URL(location.href); if (u.searchParams.has('lang')) { u.searchParams.delete('lang'); try { history.replaceState(null, '', u); } catch {} }
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm) return L.set(l);
    /* بابان يُغلقان، يضيء عليهما اسم اللغة، ثم يُفتحان على المكان نفسه */
    const gate = document.querySelector('.gate'); busy = true; gate.dataset.to = l; gate.className = 'gate shut';
    b.setAttribute('aria-checked', l === 'en');
    setTimeout(() => {
      const here = [...document.querySelectorAll('main > section')].find(s => s.getBoundingClientRect().bottom > innerHeight * .4), y = here && here.getBoundingClientRect().top;
      L.set(l); if (here) scrollBy({ top: here.getBoundingClientRect().top - y, behavior: 'instant' });
    }, 700);
    setTimeout(() => gate.classList.add('open'), 1750);
    setTimeout(() => { gate.className = 'gate'; busy = false; }, 2650);
  }); });
  if (L.now === 'en') L.set('en');
  root.classList.remove('to-en');
})();
