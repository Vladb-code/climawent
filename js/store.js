export const CONFIG = {
  brand: {
    name: "CLIMA",
    accent: "WENT",
    phoneDisplay: "+995 (555) 00-00-00",
    phoneRaw: "995555000000",
    telegramUser: "climawent_batumi",
    botToken: "YOUR_BOT_TOKEN",
    chatId: "YOUR_CHAT_ID",
  },
  i18n: {
    ru: {
      location: "Батуми • Аджария",
      nav: {
        services: "Услуги",
        gallery: "Работы",
        calc: "Расчет",
        faq: "FAQ",
      },
      badge: "Выезд мастера по Батуми в день обращения",
      heroTitle: `Монтаж, чистка и ремонт <span class="text-sky">кондиционеров</span> и <span class="text-amber">газовых котлов</span> в Батуми`,
      heroSub:
        "Решаем проблемы с климатом и отоплением под ключ: от закладки трасс на этапе ремонта до срочного устранения протечек, ошибок котлов и антибактериальной чистки.",
      btnCalc: "Рассчитать стоимость",
      btnCall: "Обратный звонок",
      stats: [
        { val: "8+ лет", label: "Опыт инженеров" },
        { val: "450+", label: "Квартир в ЖК Батуми" },
        { val: "60 мин", label: "Средний выезд" },
        { val: "1 год", label: "Гарантия на работы" },
      ],
      secServices: "Услуги и прозрачные цены",
      tabAc: "❄️ Кондиционеры",
      tabBoiler: "🔥 Газовые котлы",
      btnOrder: "Выбрать",
      secGallery: "Примеры выполненных работ",
      calcTitle: "Быстрый расчет и вызов мастера",
      calcSub: "Оставьте заявку прямо на сайте или отправьте в мессенджер",
      lblService: "1. Что необходимо сделать?",
      lblDistrict: "2. Район или ЖК в Батуми",
      lblPhone: "3. Ваш телефон или @telegram",
      lblNote: "4. Модель или описание проблемы",
      btnSubmitSite: "Отправить заявку",
      alertSent:
        "Заявка отправлена! Мастер свяжется с вами в течение 10 минут.",
    },
    ge: {
      location: "ბათუმი • აჭარა",
      nav: {
        services: "სერვისები",
        gallery: "ნამუშევრები",
        calc: "კალკულატორი",
        faq: "FAQ",
      },
      badge: "ხელოსნის გამოძახება ბათუმში იმავე დღეს",
      heroTitle: `<span class="text-sky">კონდიციონერების</span> და <span class="text-amber">გაზის ქვაბების</span> მონტაჟი, წმენდა და შეკეთება ბათუმში`,
      heroSub:
        "კლიმატისა და გათბობის პრობლემების სრული მოგვარება: მონტაჟიდან დაწყებული, სასწრაფო შეკეთებითა და ანტიბაქტერიული წმენდით დამთავრებული.",
      btnCalc: "ფასის გამოთვლა",
      btnCall: "ზარის შეკვეთა",
      stats: [
        { val: "8+ წელი", label: "გამოცდილება" },
        { val: "450+", label: "ბინა ბათუმში" },
        { val: "60 წთ", label: "მოსვლის დრო" },
        { val: "1 წელი", label: "გარანტია" },
      ],
      secServices: "სერვისები და ფასები",
      tabAc: "❄️ კონდიციონერები",
      tabBoiler: "🔥 გაზის ქვაბები",
      btnOrder: "არჩევა",
      secGallery: "შესრულებული სამუშაოები",
      calcTitle: "სწრაფი გამოთვლა და გამოძახება",
      calcSub: "დატოვეთ განაცხადი საიტზე ან მოგვწერეთ მესენჯერში",
      lblService: "1. რა სამუშაოა შესასრულებელი?",
      lblDistrict: "2. უბანი ან კომპლექსი ბათუმში",
      lblPhone: "3. თქვენი ტელეფონი ან @telegram",
      lblNote: "4. მოდელი ან პრობლემის აღწერა",
      btnSubmitSite: "განაცხადის გაგზავნა",
      alertSent: "განაცხადი გაგზავნილია! ხელოსანი დაგიკავშირდებათ 10 წუთში.",
    },
    en: {
      location: "Batumi • Adjara",
      nav: {
        services: "Services",
        gallery: "Works",
        calc: "Estimate",
        faq: "FAQ",
      },
      badge: "Same-day technician dispatch in Batumi",
      heroTitle: `Installation, Cleaning & Repair of <span class="text-sky">Air Conditioners</span> and <span class="text-amber">Gas Boilers</span> in Batumi`,
      heroSub:
        "Turnkey climate and heating solutions: from pre-renovation piping to emergency leak fixes, boiler error diagnostics, and antibacterial deep cleaning.",
      btnCalc: "Calculate Cost",
      btnCall: "Request a Call",
      stats: [
        { val: "8+ yrs", label: "Experience" },
        { val: "450+", label: "Apartments" },
        { val: "60 min", label: "Arrival Time" },
        { val: "1 year", label: "Warranty" },
      ],
      secServices: "Services & Transparent Pricing",
      tabAc: "❄️ Air Conditioners",
      tabBoiler: "🔥 Gas Boilers",
      btnOrder: "Select",
      secGallery: "Recent Works",
      calcTitle: "Quick Estimate & Dispatch",
      calcSub: "Submit a request directly or open a chat in messenger",
      lblService: "1. Service needed",
      lblDistrict: "2. District or Residential Complex",
      lblPhone: "3. Your Phone or @telegram",
      lblNote: "4. Unit model or issue details",
      btnSubmitSite: "Send Request",
      alertSent:
        "Request sent! Our engineer will contact you within 10 minutes.",
    },
  },
  services: {
    ac: [
      {
        id: "ac-clean",
        icon: "🧼",
        title: {
          ru: "Чистка и дезинфекция",
          ge: "წმენდა და დეზინფექცია",
          en: "Deep Cleaning",
        },
        desc: {
          ru: "Разборка блока, мойка высоким давлением в сервис-пакете, удаление плесени и грибка.",
          ge: "ბლოკის დაშლა, მაღალი წნევით რეცხვა, ობის მოცილება.",
          en: "Disassembly, high-pressure wash with service bag, mold removal.",
        },
        price: "80 GEL",
      },
      {
        id: "ac-install",
        icon: "🛠",
        title: {
          ru: "Стандартный монтаж",
          ge: "სტანდარტული მონტაჟი",
          en: "Standard Installation",
        },
        desc: {
          ru: "Установка блоков, прокладка медной трассы, вакуумирование и проверка герметичности.",
          ge: "ბლოკების მონტაჟი, სპილენძის მილების გაყვანა, ვაკუუმირება.",
          en: "Mounting, copper piping, vacuuming, and leak testing.",
        },
        price: "250 GEL",
      },
      {
        id: "ac-repair",
        icon: "❄️",
        title: {
          ru: "Заправка и ремонт",
          ge: "ფრეონი და შეკეთება",
          en: "Freon & Repair",
        },
        desc: {
          ru: "Поиск утечек, заправка по весам (R410A, R32), устранение течи воды в комнату.",
          ge: "გაჟონვის აღმოფხვრა, ფრეონის დამატება, წყლის წვეთვის შეჩერება.",
          en: "Leak fix, refrigerant charging (R410A/R32), drain unclogging.",
        },
        price: "70 GEL",
      },
    ],
    boiler: [
      {
        id: "b-repair",
        icon: "🔥",
        title: {
          ru: "Срочный ремонт котла",
          ge: "ქვაბის შეკეთება",
          en: "Boiler Repair",
        },
        desc: {
          ru: "Диагностика ошибок, замена трехходового клапана, насоса, датчиков и ремонт плат.",
          ge: "შეცდომების დიაგნოსტიკა, სარქვლის, ტუმბოს და პლატის შეკეთება.",
          en: "Error diagnostics, 3-way valve, pump, sensor, and PCB repair.",
        },
        price: "80 GEL",
      },
      {
        id: "b-service",
        icon: "⚙️",
        title: {
          ru: "Ежегодное ТО и промывка",
          ge: "ტექ. მომსახურება",
          en: "Annual Maintenance",
        },
        desc: {
          ru: "Чистка камеры сгорания, подкачка бака, химическая промывка теплообменника.",
          ge: "წვის კამერის წმენდა, ავზის დატუმბვა, თბომცვლელის რეცხვა.",
          en: "Combustion cleaning, tank pressurization, heat exchanger flush.",
        },
        price: "120 GEL",
      },
      {
        id: "b-install",
        icon: "🏠",
        title: {
          ru: "Монтаж и первый запуск",
          ge: "მონტაჟი და გაშვება",
          en: "Boiler Installation",
        },
        desc: {
          ru: "Установка котла, монтаж дымохода, обвязка трубами и настройка давления газа.",
          ge: "ქვაბის მონტაჟი, საკვამურის დაყენება, გაზის წნევის რეგულირება.",
          en: "Boiler mounting, flue setup, pipework, and gas calibration.",
        },
        price: "250 GEL",
      },
    ],
  },
  gallery: [
    {
      bg: "linear-gradient(135deg, #0284c7, #0369a1)",
      badge: "❄️ Мойка и дезинфекция",
      title: {
        ru: "Чистка внутреннего блока (Orbi City)",
        ge: "შიდა ბლოკის წმენდა",
        en: "Indoor Unit Deep Clean",
      },
    },
    {
      bg: "linear-gradient(135deg, #d97706, #b45309)",
      badge: "🔥 Обвязка и запуск",
      title: {
        ru: "Обвязка газового котла Bosch",
        ge: "გაზის ქვაბის მონტაჟი",
        en: "Bosch Gas Boiler Piping",
      },
    },
    {
      bg: "linear-gradient(135deg, #0f172a, #334155)",
      badge: "🛠 Вакуумирование",
      title: {
        ru: "Монтаж трассы и опрессовка",
        ge: "სისტემის ვაკუუმირება",
        en: "System Vacuuming & Test",
      },
    },
  ],
  faq: [
    {
      q: {
        ru: "Как часто нужно чистить кондиционер в Батуми?",
        ge: "რამდენად ხშირად სჭირდება წმენდა?",
        en: "How often to clean AC in Batumi?",
      },
      a: {
        ru: "Из-за высокой влажности в Аджарии внутри быстро растет плесень. Минимум 1 раз в год (весной), при работе на обогрев — 2 раза в год.",
        ge: "მაღალი ტენიანობის გამო წელიწადში მინიმუმ 1-ხელ (გაზაფხულზე), გათბობაზე მუშაობისას — 2-ჯერ.",
        en: "Due to humidity, at least once a year in spring, or twice if used for winter heating.",
      },
    },
    {
      q: {
        ru: "Почему из кондиционера капает вода в комнату?",
        ge: "რატომ წვეთავს წყალი?",
        en: "Why is water dripping indoors?",
      },
      a: {
        ru: "В 90% случаев забит дренаж. Также течь бывает при нехватке фреона. Устраняем за 30–40 минут.",
        ge: "90% შემთხვევაში გაჭედილია სადრენაჟე მილი. ვაგვარებთ 30-40 წუთში.",
        en: "Usually a clogged drain pipe or low refrigerant. Fixed in 30–40 mins.",
      },
    },
  ],
};

export const store = {
  state: {
    lang: "ru",
    tab: "ac",
    selectedService: "ac-clean",
    modalCallOpen: false,
  },
  listeners: [],
  subscribe(fn) {
    this.listeners.push(fn);
  },
  setState(partial) {
    this.state = { ...this.state, ...partial };
    this.listeners.forEach((fn) => fn());
  },
};
