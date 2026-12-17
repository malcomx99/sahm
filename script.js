const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const languageButton = document.querySelector(".language-toggle");
const descriptionMeta = document.querySelector('meta[name="description"]');
const serviceTabs = Array.from(document.querySelectorAll(".service-tab"));
const servicePanels = Array.from(document.querySelectorAll(".service-panel"));
const siteLoader = document.querySelector(".site-loader");
const englishText = new WeakMap();
const englishAttributes = new WeakMap();
const englishTitle = document.title;
const englishDescription = descriptionMeta ? descriptionMeta.content : "";

if (siteLoader) {
  siteLoader.hidden = false;
  document.body.classList.add("is-loading");

  let pageLoaded = document.readyState === "complete";
  let minimumTimePassed = false;
  let dismissed = false;
  const dismissLoader = () => {
    if (dismissed) return;
    dismissed = true;
    document.body.classList.remove("is-loading");
    siteLoader.setAttribute("aria-hidden", "true");
    siteLoader.classList.add("is-hidden");
  };
  const dismissWhenReady = () => {
    if (pageLoaded && minimumTimePassed) dismissLoader();
  };

  window.setTimeout(() => {
    minimumTimePassed = true;
    dismissWhenReady();
  }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 180 : 1500);

  if (!pageLoaded) {
    window.addEventListener("load", () => {
      pageLoaded = true;
      dismissWhenReady();
    }, { once: true });
  }

  window.setTimeout(dismissLoader, 5000);
}

const englishToArabic = new Map(Object.entries({
  "Sahm Almutawra | Flooring that makes a difference": "سهم المطورة | أرضيات تصنع الفرق",
  "Start a Project | Sahm Almutawra": "ابدأ مشروعك | سهم المطورة",
  "Tell Sahm Almutawra about your flooring, epoxy, waterproofing or construction project.": "أخبر سهم المطورة عن مشروع الأرضيات أو الإيبوكسي أو العزل المائي أو الإنشاءات.",
  "Sahm Almutawra provides specialist industrial flooring, epoxy and waterproofing solutions across Saudi Arabia.": "تقدم سهم المطورة حلولًا متخصصة للأرضيات الصناعية والإيبوكسي والعزل المائي في جميع أنحاء المملكة العربية السعودية.",
  "Sahm Advanced | Flooring that makes a difference": "سهم المطورة | أرضيات تصنع الفرق",
  "Start a Project | Sahm Advanced": "ابدأ مشروعك | سهم المطورة",
  "Tell Sahm Advanced about your flooring, epoxy, waterproofing or construction project.": "أخبر سهم المطورة عن مشروع الأرضيات أو الإيبوكسي أو العزل المائي أو الإنشاءات.",
  "Sahm Advanced provides specialist industrial flooring, epoxy and waterproofing solutions across Saudi Arabia.": "تقدم سهم المطورة حلولًا متخصصة للأرضيات الصناعية والإيبوكسي والعزل المائي في جميع أنحاء المملكة العربية السعودية.",
  "Sahm Advanced - Home": "سهم المطورة - الرئيسية",
  "سهم المطورة - الرئيسية": "سهم المطورة - الرئيسية",
  "Sahm Advanced Company logo": "شعار شركة سهم المطورة",
  "Loading Sahm Advanced": "جارٍ تحميل سهم المطورة",
  "Saudi expertise. Built to last.": "خبرة سعودية. جودة تدوم.",
  "Preparing your experience": "جارٍ تجهيز تجربتك",
  "Industrial flooring · Epoxy · Waterproofing": "الأرضيات الصناعية · الإيبوكسي · العزل المائي",
  "— Nouria": "— النورية",
  "— Makkah": "— مكة المكرمة",
  "— Awali District": "— حي العوالي",
  "— Al Baghdadi Co.": "— شركة البغدادي",
  "Serving projects across Saudi Arabia": "نخدم المشاريع في جميع أنحاء المملكة",
  "Jeddah, Saudi Arabia": "جدة، المملكة العربية السعودية",
  "Open menu": "فتح القائمة",
  "Main navigation": "القائمة الرئيسية",
  "Service categories": "فئات الخدمات",
  "Switch to Arabic": "التبديل إلى العربية",
  "Switch to English": "التبديل إلى الإنجليزية",
  "Switch to light mode": "التبديل إلى الوضع الفاتح",
  "Switch to dark mode": "التبديل إلى الوضع الداكن",
  "About": "من نحن",
  "About us": "من نحن",
  "Services": "الخدمات",
  "Projects": "المشاريع",
  "Process": "آلية العمل",
  "Specialties": "التخصصات",
  "Our team": "فريقنا",
  "Equipment": "المعدات",
  "Our clients": "عملاؤنا",
  "Locations": "مناطق الخدمة",
  "Why Sahm?": "لماذا سهم المطورة؟",
  "Why Sahm Advanced?": "لماذا سهم المطورة؟",
  "Contact": "تواصل معنا",
  "Contact us": "تواصل معنا",
  "Request a consultation": "اطلب استشارة",
  "Sahm": "سهم",
  "Advanced": "المطورة",
  "Sahm Advanced": "سهم المطورة",
  "SAHM ADVANCED": "سهم المطورة",
  "SAHM ALMUTAWRA": "سهم المطورة",
  "Experience that builds stronger floors": "خبرة تصنع أرضيات أقوى",
  "FLOORING": "أنظمة",
  "SYSTEMS THAT PERFORM": "أنظمة الأرضيات تؤدي بكفاءة",
  "Flooring": "أنظمة",
  "that performs.": "أرضيات تؤدي بكفاءة.",
  "From epoxy floors to heavy-duty industrial systems, we deliver precise work, dependable quality and on-time results.": "من أرضيات الإيبوكسي إلى الأنظمة الصناعية الثقيلة، ننفذ بدقة وجودة موثوقة ونلتزم بمواعيد التسليم.",
  "High-tolerance concrete floors, heavy-duty floor toppings including epoxy, polyurethane coatings, self-leveling and screed toppings, polyurea floor toppings, and more. Decorative flooring for interior and exterior use, including microcement floors, terrazzo floors, and stamped concrete decorative flooring for driveways and walkways.": "أرضيات خرسانية عالية الدقة وأنظمة تغطية للأحمال الثقيلة تشمل الإيبوكسي، والدهانات البولي يوريثانية، والأرضيات ذاتية التسوية والسكريد، والطبقات البوليورية، وغيرها. كما نوفر أرضيات ديكورية للاستخدام الداخلي والخارجي، تشمل الميكروسمنت والتيرازو والأرضيات الخرسانية المطبوعة للمداخل وممرات المشاة.",
  "Explore our services": "اكتشف خدماتنا",
  "View our projects": "شاهد مشاريعنا",
  "Experienced on-site team": "فريق ميداني ذو خبرة",
  "Quality you notice from the very first step": "جودة تلاحظها من أول خطوة",
  "Complete flooring solutions": "حلول متكاملة للأرضيات",
  "Industrial flooring • Epoxy • Waterproofing": "أرضيات صناعية • إيبوكسي • عزل مائي",
  "Scroll to explore": "مرر لاكتشاف المزيد",
  "Our numbers": "أرقامنا",
  "Years of experience": "سنوات من الخبرة",
  "Service regions": "مناطق الخدمة",
  "Specialized services": "خدمات متخصصة",
  "Industrial flooring,": "حلول هندسية،",
  "epoxy and waterproofing.": "وخدمات الإنشاء.",
  "Engineering solutions": "حلول هندسية",
  "and construction services.": "وخدمات الإنشاء.",
  "Sahm Advanced project work": "من أعمال شركة سهم المطورة",
  "10 years": "10 سنوات",
  "of experience": "من الخبرة",
  "Expertise in every detail. Confidence in every result.": "خبرة في التفاصيل. ثقة في النتيجة.",
  "We build the foundation": "نبني الأساس",
  "for": "لـ",
  "achievements.": "الإنجازات.",
  "Sahm Advanced is a Saudi company established in Jeddah to contribute to the Kingdom’s progress. Our qualified technical team specializes in flooring, insulation and epoxy coatings.": "تأسست سهم المطورة في جدة، وهي شركة سعودية تساهم في تنمية المملكة من خلال خدماتها في جميع أنحاء المملكة. ويختص فريقنا الفني المؤهل بالأرضيات والعزل ودهانات الإيبوكسي.",
  "Sahm Almutawra is a Saudi company established in Jeddah, contributing throughout the Kingdom. Our qualified technical team specializes in flooring, insulation, and epoxy coatings.": "تأسست سهم المطورة في جدة، وهي شركة سعودية تساهم في تنمية المملكة من خلال خدماتها في جميع أنحاء المملكة. ويختص فريقنا الفني المؤهل بالأرضيات والعزل ودهانات الإيبوكسي.",
  "We provide self-leveling epoxy and waterproofing using modern technologies and specialized equipment, including dust extraction and floor-preparation systems, for precise results that meet our customers’ expectations.": "نقدم مجموعة واسعة من الحلول والخدمات الهندسية للمشاريع السكنية والتجارية والصناعية ومشاريع البنية التحتية.",
  "We provide a wide range of engineering solutions and services in residential, commercial, industrial, and infrastructure projects.": "نقدم مجموعة واسعة من الحلول والخدمات الهندسية للمشاريع السكنية والتجارية والصناعية ومشاريع البنية التحتية.",
  "Discover what sets us apart": "اكتشف ما يميزنا",
  "Technical expertise": "خبرة فنية",
  "and efficiency": "وكفاءة",
  "Competitive prices": "أسعار تنافسية",
  "and high quality": "وجودة عالية",
  "On-time": "في الوقت المحدد",
  "delivery": "للتسليم",
  "Sahm Advanced company license": "ترخيص شركة سهم المطورة",
  "View company license": "عرض ترخيص الشركة",
  "Smart solutions,": "حلول ذكية،",
  "for every floor.": "لكل أرضية.",
  "We select the right system for your site and its use, then apply it precisely—from preparation through handover.": "نختار النظام المناسب لطبيعة موقعك واستخدامه، وننفذه بدقة من التجهيز وحتى التسليم.",
  "Industrial flooring": "الأرضيات الصناعية",
  "High-quality concrete floors precisely leveled with advanced laser-screed technology.": "أرضيات خرسانية عالية الجودة بتسوية دقيقة باستخدام تقنية الليزر.",
  "Ask about industrial flooring": "استفسر عن الأرضيات الصناعية",
  "Heavy-duty floor topping systems": "أنظمة تغطية للأحمال الثقيلة",
  "Heavy-duty floor toppings": "أرضيات للأحمال الثقيلة",
  "Durable systems designed for high loads, heavy machinery and demanding industrial operations.": "أنظمة متينة تتحمل الأوزان العالية والآليات الثقيلة وظروف التشغيل الصناعية القاسية.",
  "Ask about heavy-duty flooring": "استفسر عن الأرضيات الثقيلة",
  "Flooring for vehicle and equipment traffic": "أرضيات لحركة المركبات والمعدات",
  "Traffic floor toppings": "أرضيات للحركة المرورية",
  "Specialized surfaces for continuous vehicle and equipment traffic, with excellent abrasion resistance.": "حلول تتحمل حركة المركبات والمعدات المستمرة وتتميز بمقاومة عالية للاهتراء.",
  "Ask about traffic flooring": "استفسر عن أرضيات الحركة",
  "Resinous flooring systems": "أنظمة أرضيات راتنجية",
  "Resinous floor toppings": "أرضيات راتنجية",
  "Seamless, durable and easy-to-maintain surfaces for industrial and commercial spaces.": "أسطح متصلة ومتينة وسهلة الصيانة للمساحات الصناعية والتجارية.",
  "Ask about resinous flooring": "استفسر عن الأرضيات الراتنجية",
  "Modern decorative flooring": "أرضيات ديكورية حديثة",
  "Decorative flooring": "أرضيات ديكورية",
  "Attractive finishes that combine modern design, durability and quality workmanship.": "تشطيبات تجمع بين التصميم العصري والمتانة وجودة التنفيذ.",
  "Ask about decorative flooring": "استفسر عن الأرضيات الديكورية",
  "Anti-static flooring": "أرضيات مضادة للكهرباء الساكنة",
  "Systems that control electrostatic discharge and protect sensitive equipment.": "أنظمة تحد من التفريغ الكهروستاتيكي وتحمي المعدات الحساسة.",
  "Ask about anti-static flooring": "استفسر عن الأرضيات المضادة للكهرباء الساكنة",
  "Wet injection for concrete repair": "حقن رطب لمعالجة الخرسانة",
  "Wet injection for cracks and voids": "حقن رطب للشقوق والفراغات",
  "Sealing cracks and voids in concrete to help prevent water leakage and restore the structure.": "معالجة الشقوق والفراغات في الخرسانة للمساعدة في منع تسرب المياه واستعادة سلامة المنشأة.",
  "Ask about wet injection": "استفسر عن الحقن الرطب",
  "Dry injection works": "أعمال الحقن الجاف",
  "Dry injection": "الحقن الجاف",
  "Filling cracks and internal voids in concrete structures with suitable injection materials.": "ملء الشقوق والفراغات الداخلية في المنشآت الخرسانية بمواد حقن مناسبة.",
  "Ask about dry injection": "استفسر عن الحقن الجاف",
  "Grouting for concrete structures": "حقن الجراوت للمنشآت الخرسانية",
  "Grouting": "أعمال الجراوت",
  "Providing professional grouting services fill voids, cavities, pockets for structural filling purposes.": "تقديم خدمات جراوت احترافية لملء الفراغات والتجاويف والفجوات لأغراض التعبئة الإنشائية.",
  "Ask about grouting": "استفسر عن الجراوت",
  "Why Sahm Advanced?": "لماذا سهم المطورة؟",
  "Every detail": "كل تفصيلة",
  "has a": "لها",
  "standard.": "معيار.",
  "Exceptional results start with a skilled team, capable equipment and a commitment that never changes.": "النتائج المتميزة تبدأ بفريق محترف ومعدات كفؤة والتزام ثابت.",
  "Let’s start your project": "لنبدأ مشروعك",
  "Innovation": "الابتكار",
  "We use the latest technologies in flooring and epoxy solutions.": "نواكب أحدث التقنيات في حلول الأرضيات والإيبوكسي.",
  "Quality & precision": "الجودة والدقة",
  "Reliable solutions delivered with expert craftsmanship.": "حلول موثوقة وتنفيذ متقن بأيدي خبراء.",
  "Integrity & accountability": "النزاهة والمسؤولية",
  "We do what we say and take ownership of every result.": "نفي بوعودنا ونتحمل مسؤولية نتائج أعمالنا.",
  "Safety first": "السلامة أولًا",
  "We protect people, work sites and the environment.": "نحمي الأشخاص ومواقع العمل والبيئة.",
  "Client focus": "التركيز على العميل",
  "Clear communication, consistent service and a focus on customer satisfaction.": "تواصل واضح وخدمة ثابتة واهتمام برضا العميل.",
  "Our work": "من أعمالنا",
  "On the ground,": "على أرض الواقع،",
  "results we are proud of.": "نتائج نفتخر بها.",
  "Have a project? Get in touch": "لديك مشروع؟ تواصل معنا",
  "Project image from Sahm Advanced": "صورة مشروع من أعمال سهم المطورة",
  "Project 01": "المشروع 01",
  "Civil Defense project": "مشروع الدفاع المدني",
  "Nouria": "النورية",
  "Project 02": "المشروع 02",
  "Mothmerat Company": "شركة مثمرات",
  "Borj Mawasem": "برج مواسم",
  "Project 03": "المشروع 03",
  "Moeness Alshayeb Company": "شركة مؤنس الشايب",
  "Makkah": "مكة المكرمة",
  "Project 04": "المشروع 04",
  "Bank of Alnemaa": "بنك الإنماء",
  "Awali District": "حي العوالي",
  "Project 05": "المشروع 05",
  "Thai Water": "مصنع مياه تاي",
  "Factory": "للمياه",
  "Project 06 / Jeddah": "المشروع 06 / جدة",
  "Sari Hotel": "فندق ساري",
  "Al Baghdadi Co.": "شركة البغدادي",
  "Project 07 / Jeddah": "المشروع 07 / جدة",
  "Al Novotel": "نوفوتيل",
  "Hotel": "فندق",
  "Project 08 / Makkah": "المشروع 08 / مكة المكرمة",
  "Al-Sebaey Tower": "برج السباعي",
  "Project 09 / Makkah": "المشروع 09 / مكة المكرمة",
  "Hilton": "هيلتون",
  "Commercial and residential projects — 9 featured projects": "مشاريع تجارية وسكنية — 9 مشاريع مميزة",
  "From Jeddah and Makkah to regions across the Kingdom": "من جدة ومكة إلى مختلف مناطق المملكة",
  "Specialized expertise.": "تخصص دقيق.",
  "Performance that lasts.": "أداء يدوم.",
  "We specialize in surface treatment and epoxy coatings, with solutions tailored to each space.": "نتخصص في معالجة الأسطح ودهانات الإيبوكسي بحلول مصممة لتلبية احتياج كل مساحة.",
  "Talk to our team": "تحدث مع فريقنا",
  "Epoxy coating": "طلاء الإيبوكسي",
  "Epoxy paste and two coats of approved epoxy paint": "معجون وطبقتان من دهان الإيبوكسي المعتمد",
  "Self-leveling epoxy": "إيبوكسي ذاتي التسوية",
  "Seamless floors for hospitals and factories": "أرضيات متجانسة للمستشفيات والمصانع",
  "Epoxy mortar": "إيبوكسي مونة",
  "Protective floor coatings, 3–9 mm thick": "طبقات حماية للأرضيات بسماكة 3–9 مم",
  "Road and parking line marking": "تخطيط الطرق والمواقف",
  "To Saudi and international standards": "وفق المعايير السعودية والدولية",
  "Concrete works": "الأعمال الخرسانية",
  "Reinforced concrete and power-trowel floor finishing": "أعمال الخرسانة المسلحة وتشطيب الأرضيات بمروحة التنعيم",
  "Epoxy waterproofing": "العزل المائي بالإيبوكسي",
  "Specialized protective solutions": "حلول حماية متخصصة",
  "Our team & safety": "فريقنا وسلامتنا",
  "Our team is the foundation": "فريقنا أساس",
  "of every achievement.": "كل إنجاز.",
  "We consider our employees our most valuable asset. We continually improve our service while protecting our people and the environment.": "نعتبر موظفينا أهم أصول الشركة. نطور خدماتنا باستمرار مع حماية فريقنا والبيئة.",
  "We prioritize workplace health and safety, environmental protection and quality improvement, in line with relevant policies and standards.": "نعطي الأولوية للصحة والسلامة المهنية وحماية البيئة وتحسين الجودة وفق السياسات والمعايير ذات الصلة.",
  "People’s health and workplace safety": "صحة الأفراد وسلامة موقع العمل",
  "Environmental protection and dust reduction": "حماية البيئة والحد من الغبار",
  "Continuous service-quality improvement": "التحسين المستمر لجودة الخدمة",
  "Commitment to health and safety policies": "الالتزام بسياسات الصحة والسلامة",
  "Sahm Advanced equipment": "معدات سهم المطورة",
  "Additional flooring equipment": "معدات إضافية للأرضيات",
  "Modern, specialized equipment": "معدات حديثة ومتخصصة",
  "Equipment & team": "المعدات والفريق",
  "Execution strength": "قوة التنفيذ",
  "in": "في",
  "the details.": "التفاصيل.",
  "We equip our teams with modern tools for insulation, coatings and floor treatment. Specialized grinding and dust-extraction equipment helps us deliver cleaner, more precise work.": "نجهز فرقنا بمعدات حديثة للعزل والدهانات ومعالجة الأرضيات. وتساعد أجهزة الصقل واستخراج الغبار على تنفيذ أعمال أدق وأنظف.",
  "Specialized epoxy-coating equipment": "معدات متخصصة لدهان الإيبوكسي",
  "Floor treatment and preparation equipment": "معدات معالجة وتجهيز الأرضيات",
  "Dust-extraction systems": "أنظمة استخراج الغبار",
  "Greater precision and quality": "دقة وجودة أعلى",
  "Ask about our capabilities": "اسألنا عن إمكانياتنا",
  "Our vision": "رؤيتنا",
  "We seek the latest solutions and technologies in": "نسعى إلى أحدث الحلول والتقنيات في مجال",
  "epoxy flooring.": "أرضيات الإيبوكسي.",
  "We aim to keep progressing, deliver high quality at competitive prices, and earn trust in insulation and epoxy flooring—with customer satisfaction as our priority.": "نسعى إلى التطور المستمر وتقديم جودة عالية وأسعار تنافسية وبناء اسم موثوق في العزل وأرضيات الإيبوكسي، مع وضع رضا العميل في مقدمة أولوياتنا.",
  "Built on trust,": "ثقة نبنيها",
  "together.": "معًا.",
  "We are proud of our customers’ trust and partnerships across industries.": "نفخر بثقة عملائنا وشراكاتنا في مختلف القطاعات.",
  "Client logo 1": "شعار العميل 1",
  "Client logo 2": "شعار العميل 2",
  "Client logo 3": "شعار العميل 3",
  "Client logo 4": "شعار العميل 4",
  "Client logo 5": "شعار العميل 5",
  "Client logo 6": "شعار العميل 6",
  "Client logo 7": "شعار العميل 7",
  "Client logo 8": "شعار العميل 8",
  "Client logo 9": "شعار العميل 9",
  "Close to you": "أقرب إليك",
  "Across the Kingdom,": "نغطي المملكة،",
  "here to serve your project.": "ونخدم مشروعك.",
  "Our branches and service regions bring Sahm closer to your project.": "فروعنا ومناطق خدمتنا تجعل سهم أقرب إلى مشروعك.",
  "Jazan": "جازان",
  "Riyadh": "الرياض",
  "Tabuk": "تبوك",
  "Makkah — Jeddah": "مكة المكرمة — جدة",
  "Dammam — Khobar": "الدمام — الخبر",
  "Your next project starts here": "مشروعك القادم يبدأ هنا",
  "Your next project": "مشروعك القادم",
  "deserves": "يستحق",
  "a better foundation.": "أرضية أفضل.",
  "Our team is ready to understand your needs and recommend the right solution.": "فريقنا جاهز لفهم احتياجك واقتراح الحل المناسب لمشروعك.",
  "Contact us on WhatsApp": "تواصل معنا عبر واتساب",
  "Or call us": "أو اتصل بنا",
  "Explore": "استكشف",
  "WhatsApp ↗": "واتساب ↗",
  "Facebook ↗": "فيسبوك ↗",
  "Download company profile": "تحميل ملف الشركة",
  "© 2026 Sahm Advanced. All rights reserved.": "© 2026 سهم المطورة. جميع الحقوق محفوظة.",
  "Back to top ↑": "العودة للأعلى ↑",
  "Saudi expertise": "بخبرة سعودية",
  "Specialized industrial flooring, epoxy and waterproofing solutions across Saudi Arabia.": "حلول متخصصة للأرضيات الصناعية والإيبوكسي والعزل المائي في جميع أنحاء المملكة العربية السعودية.",
  "General Construction & Finishing Works": "الإنشاءات العامة وأعمال التشطيبات",
  "General Contracting Including Construction Services & Finishing Works": "المقاولات العامة وتشمل خدمات الإنشاء وأعمال التشطيبات",
  "Engineering Demolition Works": "أعمال الهدم",
  "Demolition Works": "أعمال الهدم",
  "Offering concrete and reinforcement corrosion repair services, including damaged concrete removal, steel reinforcement treatment, installation of cathodic protection systems to prevent future corrosion, and application of new repair mortars using form-and-pump or traditional casting solutions.": "تقديم خدمات إصلاح التآكل في الخرسانة وحديد التسليح، وتشمل إزالة الخرسانة المتضررة ومعالجة حديد التسليح وتركيب أنظمة الحماية الكاثودية لمنع التآكل مستقبلاً، وتطبيق مونة الإصلاح باستخدام أنظمة القولبة والضخ أو الصب التقليدي.",
  "Providing specialized solutions for correcting excessive structural deflection through controlled slab lifting and structural strengthening against future deflection using post-tensioning, steel sections, or other engineering methods.": "تقديم حلول متخصصة لمعالجة الانحراف الإنشائي الزائد عن طريق رفع البلاطات بطريقة محكمة وتقوية المنشآت لمنع حدوث انحراف مستقبلي باستخدام أنظمة ما بعد الشد أو القطاعات الحديدية أو وسائل هندسية أخرى.",
  "Providing design-and-build micropiling solutions for foundation support and ground stabilization, using small-diameter drilled piles to transfer structural loads to deeper and stronger soil layers.": "تقديم حلول تصميم وتنفيذ الخوازيق الدقيقة لدعم الأساسات وتحسين استقرار التربة، باستخدام خوازيق محفورة صغيرة القطر لنقل الأحمال الإنشائية إلى طبقات تربة أعمق وأقوى.",
  "Design and implementation of chemical and cementitious soil grouting solutions to improve ground strength, reduce permeability, fill underground voids, and enhance soil stability.": "تصميم وتنفيذ حلول حقن التربة بالمواد الكيميائية والإسمنتية لتحسين قوة التربة وتقليل نفاذيتها وملء الفراغات تحت الأرض وتعزيز ثباتها.",
  "Licence & Certificate": "الترخيص والشهادة",
  "Certificates & approvals": "الشهادات والاعتمادات",
  "Verified standards.": "معايير موثّقة.",
  "Trusted delivery.": "تنفيذ موثوق.",
  "Official documents": "المستندات الرسمية",
  "Licence &": "الترخيص و",
  "Certificate.": "الشهادات.",
  "Selected work": "أعمال مختارة",
  "Projects that show": "مشاريع تعبّر عن",
  "how we build.": "طريقة تنفيذنا.",
  "One team.": "فريق واحد.",
  "Every capability.": "وإمكانيات متكاملة.",
  "Our services": "خدماتنا",
  "Industrial Flooring": "الأرضيات الصناعية",
  "Injection Works": "أعمال الحقن",
  "Structural Retrofitting": "تدعيم وتأهيل المنشآت",
  "Foundations & Soil": "الأساسات وتحسين التربة",
  "Forensic Engineering": "الهندسة الجنائية وفحص المنشآت",
  "General Contracting": "المقاولات العامة",
  "Demolition Works": "أعمال الهدم",
  "High-performance floor systems": "أنظمة أرضيات عالية الأداء",
  "Crack, void and structural filling": "معالجة الشروخ والفراغات والتعبئة الإنشائية",
  "Repair and strengthening solutions": "حلول الإصلاح والتقوية",
  "Ground improvement and support": "تحسين التربة ودعم الأساسات",
  "Condition assessment and diagnosis": "تقييم الحالة وتشخيص الأضرار",
  "Construction and finishing works": "أعمال الإنشاء والتشطيبات",
  "Controlled removal and support": "الهدم المنظم والدعم المؤقت",
  "View project photos": "عرض صور المشروع",
  "Start a Project": "ابدأ مشروعك",
  "Commercial Construction & Finishing": "إنشاء وتشطيب المنشآت التجارية",
  "Slabs on Grade & Rafts": "البلاطات الأرضية والأساسات الراحِلة",
  "Al Zamil Factory": "مصنع الزامل",
  "Structural Repair & Rehabilitation": "إصلاح وتأهيل المنشآت",
  "Industrial Epoxy Flooring": "أرضيات إيبوكسي صناعية",
  "Helipad Coating & Marking": "طلاء وتحديد مهبط الهليكوبتر",
  "Built on precision.": "نبني بدقة.",
  "Trusted for performance.": "موثوقون في الأداء.",
  "About Sahm Almutawra": "عن شركة سهم المطورة",
  "Our company": "نبذة عن الشركة",
  "We build the foundation": "نضع الأساس",
  "for every achievement.": "لكل إنجاز.",
  "What guides us": "قيمنا",
  "Quality is more than": "الجودة أكثر من",
  "a final result.": "نتيجة نهائية.",
  "Start with the": "ابدأ بـ",
  "right foundation.": "الأساس الصحيح."
}));

function translateValue(value, translations) {
  const trimmed = value.trim();
  const translated = translations.get(trimmed);

  if (!translated) return value;

  const leading = value.match(/^\s*/)[0];
  const trailing = value.match(/\s*$/)[0];
  return `${leading}${translated}${trailing}`;
}

function setLanguage(language) {
  const translations = language === "ar" ? englishToArabic : null;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;

  while ((node = walker.nextNode())) {
    if (!englishText.has(node)) englishText.set(node, node.nodeValue);
    const value = englishText.get(node);
    node.nodeValue = translations ? translateValue(value, translations) : value;
  }

  document.querySelectorAll("[alt], [aria-label], [title]").forEach((element) => {
    if (!englishAttributes.has(element)) englishAttributes.set(element, {});
    const originalAttributes = englishAttributes.get(element);

    for (const attribute of ["alt", "aria-label", "title"]) {
      if (element.hasAttribute(attribute)) {
        if (!(attribute in originalAttributes)) {
          originalAttributes[attribute] = element.getAttribute(attribute);
        }
        const value = originalAttributes[attribute];
        element.setAttribute(attribute, translations ? translateValue(value, translations) : value);
      }
    }
  });

  document.querySelectorAll("[data-en][data-ar]").forEach((element) => {
    element.textContent = element.getAttribute(language === "ar" ? "data-ar" : "data-en");
    element.lang = language;
  });

  document.querySelectorAll("[data-placeholder-en][data-placeholder-ar]").forEach((element) => {
    element.setAttribute(
      "placeholder",
      element.getAttribute(language === "ar" ? "data-placeholder-ar" : "data-placeholder-en")
    );
  });

  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.title = translations ? translateValue(englishTitle, translations).trim() : englishTitle;

  if (descriptionMeta) {
    descriptionMeta.content = translations
      ? translateValue(englishDescription, translations).trim()
      : englishDescription;
  }

  languageButton.textContent = language === "ar" ? "EN" : "AR";
  languageButton.setAttribute(
    "aria-label",
    language === "ar" ? "التبديل إلى الإنجليزية" : "Switch to Arabic"
  );
}

if (menuButton && mainNav) {
  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    mainNav.classList.remove("is-open");
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    mainNav.classList.toggle("is-open", !isOpen);
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

if (serviceTabs.length && serviceTabs.length === servicePanels.length) {
  const tabList = document.querySelector(".service-tabs");
  const updateOrientation = () => {
    tabList.setAttribute(
      "aria-orientation",
      window.matchMedia("(max-width: 640px)").matches ? "horizontal" : "vertical"
    );
  };
  const activateTab = (activeIndex, focusTab = false) => {
    serviceTabs.forEach((tab, index) => {
      const isActive = index === activeIndex;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
      servicePanels[index].hidden = !isActive;
    });

    if (focusTab) serviceTabs[activeIndex].focus();
  };

  serviceTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(index));
    tab.addEventListener("keydown", (event) => {
      let nextIndex;

      if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = serviceTabs.length - 1;
      else if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        const step = event.key === "ArrowRight" && document.documentElement.dir === "rtl" ? -1 : 1;
        nextIndex = (index + step + serviceTabs.length) % serviceTabs.length;
      } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        const step = event.key === "ArrowLeft" && document.documentElement.dir === "rtl" ? 1 : -1;
        nextIndex = (index + step + serviceTabs.length) % serviceTabs.length;
      } else {
        return;
      }

      event.preventDefault();
      activateTab(nextIndex, true);
    });
  });

  updateOrientation();
  window.addEventListener("resize", updateOrientation);
  activateTab(0);
}

const serviceGalleryPages = {
  "laser screed concrete flooring": [32, 33],
  "heavy-duty floor toppings": [20, 21, 22],
  "traffic floor toppings": [26, 27, 20],
  "resinous floor toppings": [19, 20, 21],
  "decorative flooring": [32, 33],
  "anti-static flooring": [20, 21, 22],
  "wet injection (cracks & voids)": [17, 15, 16],
  "dry injection": [17, 15, 16],
  "grouting": [23],
  "crack repair": [15, 16, 17],
  "corrosion repair & protection": [14, 15, 21],
  "strengthening by section enlargement": [14, 15],
  "strengthening by cfrp": [14, 15],
  "strengthening by steel sections": [14, 15],
  "deflection repair & slab lifting": [31, 32],
  "micropiling": [23],
  "soil grouting (chemical & cementitious)": [23],
  "condition assessment tasks": [14, 15],
  "buildings": [29, 30, 31, 32],
  "infrastructure": [29, 30, 31],
  "controlled demolition": [24, 25, 26],
  "temporary shoring": [24, 29, 31]
};

const profileGallery = document.createElement("dialog");
profileGallery.className = "profile-gallery";
profileGallery.setAttribute("aria-label", "Project photos");
document.body.appendChild(profileGallery);

const normalizeServiceTitle = (title) => title.toLowerCase().replace(/\s+/g, " ").trim();
const findGalleryPages = (title) => {
  const normalized = normalizeServiceTitle(title);
  const exact = serviceGalleryPages[normalized];
  if (exact) return exact;

  const match = Object.keys(serviceGalleryPages).find((key) => normalized.includes(key) || key.includes(normalized));
  return match ? serviceGalleryPages[match] : [];
};

const externalGalleryImages = {
  "laser screed concrete flooring": [
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=85"
  ],
  "anti-static flooring": [
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85"
  ],
  "temporary shoring": [
    "https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&w=1400&q=85"
  ]
};

const getGalleryItems = (title) => {
  const normalized = normalizeServiceTitle(title);
  const pages = findGalleryPages(title);
  const items = pages.map((page) => ({
    src: `/profile-photos/page-${String(page).padStart(2, "0")}.jpg`,
    alt: `${title} - project photo ${page}`
  }));
  const external = externalGalleryImages[normalized] || [];
  external.forEach((src) => items.push({ src, alt: `${title} - related application photo` }));
  return items;
};

const openProfileGallery = (title) => {
  const isArabic = document.documentElement.lang === "ar";
  const items = getGalleryItems(title);

  profileGallery.innerHTML = `
    <div class="profile-gallery-bar">
      <div>
        <span>${isArabic ? "صور المشاريع" : "Project photos"}</span>
        <h2>${title}</h2>
      </div>
      <button type="button" class="profile-gallery-close" aria-label="${isArabic ? "إغلاق معرض الصور" : "Close photo gallery"}">×</button>
    </div>
    <div class="profile-gallery-grid">
      ${items.map((item) => `
        <figure>
          <img src="${item.src}" alt="${item.alt}" loading="lazy">
        </figure>
      `).join("")}
    </div>
  `;

  profileGallery.querySelector(".profile-gallery-close").addEventListener("click", () => profileGallery.close());
  profileGallery.showModal();
};

document.querySelectorAll(".service-project-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    const item = link.closest("li");
    const titleLink = item?.querySelector("h3 a");
    if (!titleLink) return;
    link.setAttribute("href", "projects.html");
  });
});

document.querySelectorAll(".service-list h3 a").forEach((link) => {
  link.addEventListener("click", (event) => {
    link.setAttribute("href", "projects.html");
  });
});

const certificateLinks = Array.from(document.querySelectorAll(".certificate-image"));
if (certificateLinks.length) {
  const certificateDialog = document.createElement("dialog");
  certificateDialog.className = "certificate-dialog";
  certificateDialog.setAttribute("aria-label", "Certificate document");
  certificateDialog.innerHTML = `
    <div class="certificate-dialog-bar">
      <div><span>Official document</span><h2></h2></div>
      <button type="button" class="certificate-dialog-close" aria-label="Close certificate">×</button>
    </div>
    <div class="certificate-dialog-body"><img alt=""></div>
  `;
  document.body.appendChild(certificateDialog);

  certificateDialog.querySelector(".certificate-dialog-close").addEventListener("click", () => certificateDialog.close());
  certificateDialog.addEventListener("click", (event) => {
    if (event.target === certificateDialog) certificateDialog.close();
  });

  certificateLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const card = link.closest(".certificate-card");
      const title = card?.querySelector("h3")?.textContent.trim() || "Certificate";
      const image = link.querySelector("img");
      certificateDialog.querySelector("h2").textContent = title;
      certificateDialog.querySelector("img").src = image?.src || link.href;
      certificateDialog.querySelector("img").alt = image?.alt || title;
      certificateDialog.showModal();
    });
  });
}

languageButton.addEventListener("click", () => {
  setLanguage(document.documentElement.lang === "en" ? "ar" : "en");
});

const projectForm = document.querySelector("#project-inquiry-form");
if (projectForm) {
  const detailsField = projectForm.elements.namedItem("details");
  const countElement = document.querySelector(".project-form-count b");

  if (detailsField && countElement) {
    const updateDetailsCount = () => {
      countElement.textContent = String(detailsField.value.length);
    };
    detailsField.addEventListener("input", updateDetailsCount);
    updateDetailsCount();
  }

  projectForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!projectForm.reportValidity()) return;

    const formData = new FormData(projectForm);
    const isArabic = document.documentElement.lang === "ar";
    const labels = isArabic
      ? {
          name: "الاسم",
          email: "البريد الإلكتروني",
          phone: "رقم الجوال",
          company: "الشركة",
          service: "الخدمة المطلوبة",
          sector: "قطاع المشروع",
          location: "موقع المشروع",
          budget: "الميزانية التقديرية (ريال)",
          details: "تفاصيل المشروع",
        }
      : {
          name: "Name",
          email: "Email",
          phone: "Phone",
          company: "Company",
          service: "Service required",
          sector: "Project sector",
          location: "Project location",
          budget: "Estimated budget (SAR)",
          details: "Project details",
        };
    const valueFor = (name) => String(formData.get(name) || "").trim();
    const selectedTextFor = (name) => {
      const select = projectForm.elements.namedItem(name);
      return select.selectedIndex > 0 ? select.options[select.selectedIndex].textContent.trim() : "";
    };
    const messageFields = [
      [labels.name, valueFor("name")],
      [labels.email, valueFor("email")],
      [labels.phone, valueFor("phone")],
      [labels.company, valueFor("company")],
      [labels.service, selectedTextFor("service")],
      [labels.sector, selectedTextFor("sector")],
      [labels.location, valueFor("location")],
      [labels.budget, valueFor("budget")],
      [labels.details, valueFor("details")],
    ];
    const message = [
      isArabic ? "طلب مشروع جديد - سهم المطورة" : "New project enquiry - Sahm Advanced",
      ...messageFields
        .filter(([, value]) => value)
        .map(([label, value]) => `${label}: ${value}`),
    ].join("\n");

    window.location.assign(`https://wa.me/966554460406?text=${encodeURIComponent(message)}`);
  });
}
