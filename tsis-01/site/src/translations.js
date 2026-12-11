// All site text in three languages. Exported as plain JS objects so no
// fetch() is needed — works on any static server or file subpath.

export const en = {
  meta: {
    title: 'Akniet Barakhan — Information Systems Student at KBTU',
    description:
      'Personal portfolio of Akniet Barakhan, Information Systems student at KBTU (SITE): projects, courses, achievements and contacts.',
  },
  nav: {
    home: 'Home',
    about: 'About',
    subjects: 'Subjects',
    interests: 'Interests',
    books: 'Books',
    music: 'Music',
    achievements: 'Achievements',
    projects: 'Projects',
    plans: 'Plans',
    contact: 'Contact',
    menu: 'Open menu',
    close: 'Close menu',
    skip: 'Skip to content',
  },
  lang: { label: 'Language' },
  home: {
    greeting: 'Hello, I am',
    subtitle: 'Information Systems Student at KBTU (SITE)',
    tagline:
      'Student of the School of Information Technology and Engineering, interested in software development, data and modern web technologies.',
    photoAlt: 'Portrait of Akniet Barakhan',
    photoFallback: 'AB',
    viewProjects: 'View projects',
    contactMe: 'Contact me',
    scrollDown: 'Scroll down',
  },
  about: {
    title: 'About me',
    lead:
      'I am an Information Systems student at the Kazakh-British Technical University, School of Information Technology and Engineering (SITE).',
    universityLabel: 'University',
    university: 'Kazakh-British Technical University (KBTU)',
    facultyLabel: 'Faculty',
    faculty: 'School of Information Technology and Engineering (SITE)',
    majorLabel: 'Major',
    major: 'Information Systems',
    schoolLabel: 'Previous high school',
    school: 'Lyceum No. 39',
  },
  subjects: {
    title: 'Completed subjects',
    lead: 'Courses I have successfully completed, grouped by semester. Use the filter to select a semester.',
    filterLabel: 'Filter courses by semester',
    all: 'All',
    s1: '2024–2025 Fall',
    s2: '2024–2025 Spring',
    s3: '2025–2026 Fall',
    s4: '2025–2026 Spring',
    s5: '2026–2027 Fall',
    empty: 'No courses in this semester yet.',
    count: 'courses',
    courseDesc: {
      inft1101: 'Fundamentals of information and communication technologies and practical computer skills.',
      csci1103: 'First programming course: variables, conditions, loops, functions and basic problem solving.',
      mat1245: 'Limits, derivatives and integrals of functions of one variable with engineering applications.',
      math1203: 'Vectors, matrices, systems of linear equations and their applications in engineering.',
      lan1197: 'Intermediate English (B1): academic reading, writing, listening and speaking.',
      hum1101: 'Key periods and events in the history of Kazakhstan from ancient times to independence.',
      csci1102: 'Logic, sets, relations, graphs and combinatorics as mathematical foundations of computing.',
      mat1246: 'Techniques of integration, sequences and series, and multivariable calculus basics.',
      csci1204: 'Continuation of programming: data structures, recursion, files and larger programs.',
      hum1141: 'Module of social and political knowledge: political science, sociology, cultural studies and psychology.',
      csci3115: 'Processor organization, memory hierarchy, instruction execution and low-level computer operation.',
      csci2105: 'Classic algorithms, data structures and complexity analysis for efficient problem solving.',
      phe108: 'Physical education and sport classes for general fitness and health.',
      csci2104: 'Relational databases, SQL, data modeling and basics of database application design.',
      lan1119: 'Russian language: academic and professional communication skills.',
      stat2201: 'Descriptive statistics, probability, distributions and statistical inference.',
      inft2205: 'Client-side and server-side web development: HTML, CSS, JavaScript and backend basics.',
      inft3212: 'Blockchain technology and applications: distributed ledgers, smart contracts and use cases.',
      inft2102: 'Computer networks, network protocols and IT infrastructure organization and administration.',
      lan1176: 'Professional Kazakh language at C2 level for academic and work contexts.',
      csci2106: 'Object-oriented programming and design: classes, inheritance, polymorphism and design principles.',
    },
  },
  interests: {
    title: 'Interests & hobbies',
    lead: 'What I enjoy doing outside of my studies.',
    items: {
      reading: 'Reading Kazakh literature and books',
      stretch: 'Aerostretching',
      workout: 'Working out',
      hiking: 'Hiking in the mountains',
      driving: 'Driving a car',
    },
  },
  books: {
    title: 'Favorite books',
    lead: 'Kazakh literature I keep coming back to.',
    items: [
      { title: 'Ақ Боз Үй', author: 'Smagul Elubay', note: 'Ak Boz Ui' },
      { title: 'Қаныш және Ғылыми майдан', author: 'Otbasy Khrestomatiyasy', note: 'Kanysh and the Scientific Front' },
      { title: 'Гауһар тас', author: 'Dulat Isabekov', note: 'Gauhar Tas' },
      { title: 'Атау кере', author: 'Oralkhan Bokey', note: 'Atau Kere' },
    ],
  },
  music: {
    title: 'Favorite music',
    lead: 'Tracks on repeat. Click the play icon to open a track on YouTube.',
    play: 'Open on YouTube',
    items: [
      { title: 'Love Options (연애의 조건)', artist: 'BESTie' },
      { title: "We Don't Talk Anymore (feat. Selena Gomez)", artist: 'Charlie Puth' },
      { title: 'Бақытты бол', artist: 'Нұржан Керменбаев' },
      { title: 'Радость', artist: 'Sadraddin, Andro' },
    ],
  },
  achievements: {
    title: 'Achievements',
    lead: 'Milestones I am proud of.',
    items: {
      untTitle: 'UNT — 126 points',
      untText:
        'Scored 126 points on the Unified National Testing (UNT) during admission to university.',
      engTitle: 'English B1 — self-taught',
      engText:
        'Reached English B1 level independently, without taking any language courses.',
    },
  },
  projects: {
    title: 'Projects',
    lead: 'Team and personal projects I have worked on.',
    viewOnGithub: 'View on GitHub',
    items: {
      nasa: {
        desc: 'Data collection and preparation pipeline (SIS2 team project with Kenzhebay Ayala and Akniyet Barakhan): NASA API data is saved to a raw CSV, streamed through a Kafka producer and consumer, validated with Pandera, cleaned, and loaded into SQLite.',
        pipeline: 'Pipeline: NASA API → raw_data.csv → Kafka producer → Kafka consumer → Pandera validation → cleaning → SQLite',
      },
      smartStudy: {
        desc: 'A student productivity web app to plan tasks, keep notes, schedule classes and exams, time focus blocks with a Pomodoro timer, and study with ambient rain or lo-fi sounds.',
      },
      roblox: {
        desc: 'Data collection pipeline that scrapes dynamic Roblox game charts (trending, top playing now) using Playwright, followed by data cleaning and loading into a database.',
      },
    },
  },
  plans: {
    title: 'Future plans',
    lead: 'Where I am heading next.',
    careerTitle: 'Find my career path',
    careerText:
      'Finding a career path driven by genuine personal passion and my own will.',
    mastersTitle: "Master's degree abroad",
    mastersText:
      'Pursuing a Master’s degree at a business school abroad — considering China, Italy, or the USA.',
  },
  contact: {
    title: 'Contact',
    lead: 'Feel free to reach out — I am always open to new people and ideas.',
    emailLabel: 'Email',
    copyEmail: 'Copy e-mail',
    emailCopied: 'E-mail address copied to clipboard.',
    emailCopyFailed: 'Could not copy the e-mail address. Please copy it manually.',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    privacyNote: 'How this site handles data is described on the',
    privacyLink: 'privacy page',
  },
  footer: {
    built: 'Built with Vite and plain JavaScript. No cookies, no trackers.',
    privacy: 'Privacy',
    privacyBack: 'Back to portfolio',
  },
  privacy: {
    title: 'Privacy',
    updated: 'Last updated: December 2026',
    p1:
      'This is a personal study and portfolio website of Akniet Barakhan. It publishes study and portfolio information only: education, completed courses, interests, favorite books and music, achievements, projects, and public contact links.',
    p2:
      'Zero personal data is collected. This site does not use cookies, analytics, advertising, or third-party tracking scripts of any kind. There is no contact form and no server-side data storage.',
    p3:
      'The only thing saved on your device is your chosen interface language (KK, RU, or EN). It is stored in your browser\u2019s local storage under the key "lang" so the site opens in the same language next time. You can clear it at any time by clearing your browser\u2019s site data.',
    p4:
      'No student ID, phone number, home address, or grades are published anywhere on this site.',
  },
}

export const ru = {
  meta: {
    title: 'Акниет Баракхан — студентка специальности «Информационные системы», КБТУ',
    description:
      'Личное портфолио Акниет Баракхан, студентки информационных систем КБТУ (SITE): проекты, курсы, достижения и контакты.',
  },
  nav: {
    home: 'Главная',
    about: 'Обо мне',
    subjects: 'Предметы',
    interests: 'Интересы',
    books: 'Книги',
    music: 'Музыка',
    achievements: 'Достижения',
    projects: 'Проекты',
    plans: 'Планы',
    contact: 'Контакты',
    menu: 'Открыть меню',
    close: 'Закрыть меню',
    skip: 'Перейти к содержимому',
  },
  lang: { label: 'Язык' },
  home: {
    greeting: 'Привет, я',
    subtitle: 'Студентка «Информационных систем» в КБТУ (SITE)',
    tagline:
      'Студентка Школы информационных технологий и инженерии, интересуюсь разработкой ПО, данными и современными веб-технологиями.',
    photoAlt: 'Портрет Акниет Баракхан',
    photoFallback: 'АБ',
    viewProjects: 'Смотреть проекты',
    contactMe: 'Связаться со мной',
    scrollDown: 'Прокрутить вниз',
  },
  about: {
    title: 'Обо мне',
    lead:
      'Я студентка специальности «Информационные системы» в Казахстанско-Британском техническом университете, Школа информационных технологий и инженерии (SITE).',
    universityLabel: 'Университет',
    university: 'Казахстанско-Британский технический университет (КБТУ)',
    facultyLabel: 'Факультет',
    faculty: 'Школа информационных технологий и инженерии (SITE)',
    majorLabel: 'Специальность',
    major: 'Информационные системы',
    schoolLabel: 'Предыдущая школа',
    school: 'Лицей № 39',
  },
  subjects: {
    title: 'Пройденные предметы',
    lead: 'Курсы, которые я успешно прошла, сгруппированы по семестрам. Используйте фильтр, чтобы выбрать семестр.',
    filterLabel: 'Фильтр курсов по семестру',
    all: 'Все',
    s1: '2024–2025 осень',
    s2: '2024–2025 весна',
    s3: '2025–2026 осень',
    s4: '2025–2026 весна',
    s5: '2026–2027 осень',
    empty: 'Пока нет курсов в этом семестре.',
    count: 'курсов',
    courseDesc: {
      inft1101: 'Основы информационно-коммуникационных технологий и практические навыки работы с компьютером.',
      csci1103: 'Первый курс программирования: переменные, условия, циклы, функции и основы решения задач.',
      mat1245: 'Пределы, производные и интегралы функций одной переменной с инженерными приложениями.',
      math1203: 'Векторы, матрицы, системы линейных уравнений и их инженерные приложения.',
      lan1197: 'Английский язык среднего уровня (B1): академическое чтение, письмо, аудирование и говорение.',
      hum1101: 'Ключевые периоды и события истории Казахстана с древних времён до независимости.',
      csci1102: 'Логика, множества, отношения, графы и комбинаторика как математические основы информатики.',
      mat1246: 'Методы интегрирования, последовательности и ряды, основы многомерного исчисления.',
      csci1204: 'Продолжение программирования: структуры данных, рекурсия, файлы и более крупные программы.',
      hum1141: 'Модуль социально-политических знаний: политология, социология, культурология и психология.',
      csci3115: 'Организация процессора, иерархия памяти, выполнение инструкций и низкоуровневая работа компьютера.',
      csci2105: 'Классические алгоритмы, структуры данных и анализ сложности для эффективного решения задач.',
      phe108: 'Занятия по физической культуре и спорту для общей физической подготовки и здоровья.',
      csci2104: 'Реляционные базы данных, SQL, моделирование данных и основы проектирования приложений БД.',
      lan1119: 'Русский язык: навыки академического и профессионального общения.',
      stat2201: 'Описательная статистика, вероятность, распределения и статистические выводы.',
      inft2205: 'Клиентская и серверная веб-разработка: HTML, CSS, JavaScript и основы бэкенда.',
      inft3212: 'Технологии блокчейн и их применение: распределённые реестры, смарт-контракты и сценарии использования.',
      inft2102: 'Компьютерные сети, сетевые протоколы, организация и администрирование ИТ-инфраструктуры.',
      lan1176: 'Профессиональный казахский язык уровня C2 для учёбы и работы.',
      csci2106: 'Объектно-ориентированное программирование и проектирование: классы, наследование, полиморфизм и принципы проектирования.',
    },
  },
  interests: {
    title: 'Интересы и хобби',
    lead: 'Чем я люблю заниматься вне учёбы.',
    items: {
      reading: 'Чтение казахской литературы и книг',
      stretch: 'Аэростретчинг',
      workout: 'Тренировки в зале',
      hiking: 'Походы в горы',
      driving: 'Вождение автомобиля',
    },
  },
  books: {
    title: 'Любимые книги',
    lead: 'Казахская литература, к которой я возвращаюсь.',
    items: [
      { title: 'Ақ Боз Үй', author: 'Смағұл Елубай', note: 'Ak Boz Ui' },
      { title: 'Қаныш және Ғылыми майдан', author: 'Отбасы хрестоматиясы', note: 'Kanysh and the Scientific Front' },
      { title: 'Гауһар тас', author: 'Дулат Исабеков', note: 'Gauhar Tas' },
      { title: 'Атау кере', author: 'Оралхан Бөкей', note: 'Atau Kere' },
    ],
  },
  music: {
    title: 'Любимая музыка',
    lead: 'Треки на повторе. Нажмите на иконку, чтобы открыть трек на YouTube.',
    play: 'Открыть на YouTube',
    items: [
      { title: 'Love Options (연애의 조건)', artist: 'BESTie' },
      { title: "We Don't Talk Anymore (feat. Selena Gomez)", artist: 'Charlie Puth' },
      { title: 'Бақытты бол', artist: 'Нұржан Керменбаев' },
      { title: 'Радость', artist: 'Sadraddin, Andro' },
    ],
  },
  achievements: {
    title: 'Достижения',
    lead: 'Результаты, которыми я горжусь.',
    items: {
      untTitle: 'ЕНТ — 126 баллов',
      untText:
        'Набрала 126 баллов на Едином национальном тестировании (ЕНТ) при поступлении в университет.',
      engTitle: 'Английский B1 — самостоятельно',
      engText:
        'Достигла уровня английского B1 самостоятельно, не посещая языковых курсов.',
    },
  },
  projects: {
    title: 'Проекты',
    lead: 'Командные и личные проекты, над которыми я работала.',
    viewOnGithub: 'Смотреть на GitHub',
    items: {
      nasa: {
        desc: 'Конвейер сбора и подготовки данных (командный проект SIS2: Кенжебаев Аяла и Акниет Баракхан): данные из NASA API сохраняются в исходный CSV, передаются через Kafka producer и consumer, проверяются с помощью Pandera, очищаются и загружаются в SQLite.',
        pipeline: 'Конвейер: NASA API → raw_data.csv → Kafka producer → Kafka consumer → проверка Pandera → очистка → SQLite',
      },
      smartStudy: {
        desc: 'Веб-приложение для продуктивности студентов: планирование задач, заметки, расписание занятий и экзаменов, таймер Pomodoro для фокус-блоков и звуки дождя или lo-fi для учёбы.',
      },
      roblox: {
        desc: 'Конвейер сбора данных, который парсит динамические чарты игр Roblox (тренды, топ по игрокам сейчас) с помощью Playwright, с последующей очисткой данных и загрузкой в базу данных.',
      },
    },
  },
  plans: {
    title: 'Планы на будущее',
    lead: 'К чему я иду дальше.',
    careerTitle: 'Найти свой карьерный путь',
    careerText:
      'Найти карьерный путь, движимый искренней личной страстью и собственным желанием.',
    mastersTitle: 'Магистратура за рубежом',
    mastersText:
      'Поступление в магистратуру бизнес-школы за рубежом — рассматриваю Китай, Италию или США.',
  },
  contact: {
    title: 'Контакты',
    lead: 'Буду рада связаться — всегда открыта новым людям и идеям.',
    emailLabel: 'Эл. почта',
    copyEmail: 'Скопировать e-mail',
    emailCopied: 'Адрес электронной почты скопирован.',
    emailCopyFailed: 'Не удалось скопировать адрес. Пожалуйста, скопируйте его вручную.',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    privacyNote: 'Как сайт обрабатывает данные, описано на',
    privacyLink: 'странице конфиденциальности',
  },
  footer: {
    built: 'Сделано на Vite и чистом JavaScript. Без cookies и трекеров.',
    privacy: 'Конфиденциальность',
    privacyBack: 'Вернуться к портфолио',
  },
  privacy: {
    title: 'Конфиденциальность',
    updated: 'Обновлено: декабрь 2026 года',
    p1:
      'Это личный учебно-портфолио сайт Акниет Баракхан. Здесь публикуется только учебная и портфолио-информация: образование, пройденные курсы, интересы, любимые книги и музыка, достижения, проекты и публичные ссылки для связи.',
    p2:
      'Персональные данные не собираются вовсе. Сайт не использует cookies, аналитику, рекламу или сторонние скрипты отслеживания. Контактной формы и серверного хранения данных нет.',
    p3:
      'Единственное, что сохраняется на вашем устройстве, — выбранный язык интерфейса (KK, RU или EN). Он хранится в локальном хранилище браузера под ключом "lang", чтобы сайт в следующий раз открылся на том же языке. Вы можете очистить его в любой момент, удалив данные сайта в браузере.',
    p4:
      'Номер студента, телефон, домашний адрес или оценки нигде на этом сайте не публикуются.',
  },
}

export const kk = {
  meta: {
    title: 'Ақниет Барақхан — ҚБТУ «Ақпараттық жүйелер» мамандығының студенті',
    description:
      'Ақниет Барақханның жеке портфолиосы — ҚБТУ (SITE) ақпараттық жүйелер студенті: жобалар, курстар, жетістіктер және байланыстар.',
  },
  nav: {
    home: 'Басты бет',
    about: 'Мен туралы',
    subjects: 'Пәндер',
    interests: 'Қызығушылықтар',
    books: 'Кітаптер',
    music: 'Музыка',
    achievements: 'Жетістіктер',
    projects: 'Жобалар',
    plans: 'Жоспарлар',
    contact: 'Байланыс',
    menu: 'Мәзірді ашу',
    close: 'Мәзірді жабу',
    skip: 'Мазмұнға өту',
  },
  lang: { label: 'Тіл' },
  home: {
    greeting: 'Сәлеметсіз бе, мен —',
    subtitle: 'ҚБТУ (SITE) «Ақпараттық жүйелер» мамандығының студенті',
    tagline:
      'Ақпараттық технологиялар және инженерия мектебінің студентімін. Бағдарламалық жасақтама, деректер және заманауи веб-технологиялар қызықтырамын.',
    photoAlt: 'Ақниет Барақханның портреті',
    photoFallback: 'АБ',
    viewProjects: 'Жобаларды көру',
    contactMe: 'Байланысу',
    scrollDown: 'Төмен жылжыту',
  },
  about: {
    title: 'Мен туралы',
    lead:
      'Мен Қазақстан-Британ техникалық университетінің Ақпараттық технологиялар және инженерия мектебінде (SITE) «Ақпараттық жүйелер» мамандығында оқимын.',
    universityLabel: 'Университет',
    university: 'Қазақстан-Британ техникалық университеті (ҚБТУ)',
    facultyLabel: 'Факультет',
    faculty: 'Ақпараттық технологиялар және инженерия мектебі (SITE)',
    majorLabel: 'Мамандық',
    major: 'Ақпараттық жүйелер',
    schoolLabel: 'Алдыңғы мектеп',
    school: '№ 39 лицей',
  },
  subjects: {
    title: 'Аяқтаған пәндерім',
    lead: 'Сәтті аяқтаған курстарым семестрлер бойынша топтастырылған. Семестрді таңдау үшін сүзгіні қолданыңыз.',
    filterLabel: 'Курстарды семестр бойынша сүзгілеу',
    all: 'Барлығы',
    s1: '2024–2025 күз',
    s2: '2024–2025 көктем',
    s3: '2025–2026 күз',
    s4: '2025–2026 көктем',
    s5: '2026–2027 күз',
    empty: 'Бұл семестрде әзірге курс жоқ.',
    count: 'курс',
    courseDesc: {
      inft1101: 'Ақпараттық-коммуникациялық технологиялар негіздері және компьютермен жұмыс істеу дағдылары.',
      csci1103: 'Бірінші бағдарламалау курсы: айнымалылар, шарттар, циклдер, функциялар және есеп шығарудың негіздері.',
      mat1245: 'Бір айнымалы функцияның шектері, туындылары және интегралдары, инженерлік қолданулары.',
      math1203: 'Векторлар, матрицалар, сызықтық теңдеулер жүйелері және олардың инженериядағы қолданылуы.',
      lan1197: 'Орта деңгейдегі ағылшын тілі (B1): академиялық оқу, жазу, тыңдалым және сөйлеу.',
      hum1101: 'Қазақстан тарихының ежелгі заманнан тәуелсіздікке дейінгі кезеңдері мен оқиғалары.',
      csci1102: 'Логика, жиындар, қатынастар, графтар және комбинаторика — информатиканың математикалық негіздері.',
      mat1246: 'Интегралдау әдістері, тізбектер және қатарлар, көп айнымалы есептеу негіздері.',
      csci1204: 'Бағдарламалаудың жалғасы: деректер құрылымдары, рекурсия, файлдар және үлкенірек бағдарламалар.',
      hum1141: 'Әлеуметтік-саяси білім модулі: саясаттану, әлеуметтану, мәдениеттану және психология.',
      csci3115: 'Процессор құрылымы, жад иерархиясы, команда орындау және компьютердің төменгі деңгейдегі жұмысы.',
      csci2105: 'Классикалық алгоритмдер, деректер құрылымдары және күрделілік талдауы.',
      phe108: 'Жалпы дене дайындығы мен денсаулық үшін дене шынықтыру және спорт сабақтары.',
      csci2104: 'Реляциялық дерекқорлар, SQL, деректерді модельдеу және дерекқор қосымшаларын жобалау негіздері.',
      lan1119: 'Орыс тілі: академиялық және кәсіби қарым-қатынас дағдылары.',
      stat2201: 'Сипаттама статистикасы, ықтималдық, таралу қисықтары және статистикалық қорытынды.',
      inft2205: 'Клиенттік және серверлік веб-әзірлеу: HTML, CSS, JavaScript және бэкенд негіздері.',
      inft3212: 'Блокчейн технологиясы мен қосымшалары: таратылған реестрлер, смарт-контракттар және қолдану жағдайлары.',
      inft2102: 'Компьютерлік желілер, желілік хаттамалар, ЖТ инфрақұрылымын ұйымдастыру және әкімшілендіру.',
      lan1176: 'Оқу мен жұмыс үшін C2 деңгейіндегі кәсіби қазақ тілі.',
      csci2106: 'Объектіге бағытталған бағдарламалау және жобалау: класстар, мұрагерлік, полиморфизм және жобалау принциптері.',
    },
  },
  interests: {
    title: 'Қызығушылықтар мен хобби',
    lead: 'Оқудан тыс уақытымда не істегенді ұнатамын.',
    items: {
      reading: 'Қазақ әдебиеті мен кітап оқу',
      stretch: 'Аэростретчинг',
      workout: 'Жаттығулар',
      hiking: 'Тауға жорықтар',
      driving: 'Автокөлік жүргізу',
    },
  },
  books: {
    title: 'Сүйікті кітаптарым',
    lead: 'Қайта оқитын қазақ әдебиеті.',
    items: [
      { title: 'Ақ Боз Үй', author: 'Смағұл Елубай', note: 'Ak Boz Ui' },
      { title: 'Қаныш және Ғылыми майдан', author: 'Отбасы хрестоматиясы', note: 'Kanysh and the Scientific Front' },
      { title: 'Гауһар тас', author: 'Дулат Исабеков', note: 'Gauhar Tas' },
      { title: 'Атау кере', author: 'Оралхан Бөкей', note: 'Atau Kere' },
    ],
  },
  music: {
    title: 'Сүйікті музыка',
    lead: 'Үнемі тыңдайтын тректер. Тректі YouTube-та ашу үшін белгішені басыңыз.',
    play: 'YouTube-та ашу',
    items: [
      { title: 'Love Options (연애의 조건)', artist: 'BESTie' },
      { title: "We Don't Talk Anymore (feat. Selena Gomez)", artist: 'Charlie Puth' },
      { title: 'Бақытты бол', artist: 'Нұржан Керменбаев' },
      { title: 'Радость', artist: 'Sadraddin, Andro' },
    ],
  },
  achievements: {
    title: 'Жетістіктерім',
    lead: 'Мақтаныш сезімін берген нәтижелер.',
    items: {
      untTitle: 'ҰБТ — 126 балл',
      untText:
        'Университетке түсу кезінде Бірыңғай ұлттық тестілеуден (ҰБТ) 126 балл жинадым.',
      engTitle: 'Ағылшын тілі B1 — өз бетінше',
      engText:
        'Тіл курстарына қатыспай, ағылшын тілінің B1 деңгейіне өз бетінше жеттім.',
    },
  },
  projects: {
    title: 'Жобалар',
    lead: 'Жұмыс істеген командалық және жеке жобаларым.',
    viewOnGithub: 'GitHub-та көру',
    items: {
      nasa: {
        desc: 'Деректерді жинау және дайындау конвейері (SIS2 командасының жобасы: Кенжебай Аяла мен Ақниет Барақхан): NASA API деректері шикі CSV файлына сақталады, Kafka producer мен consumer арқылы өтеді, Pandera арқылы тексеріледі, тазартылып, SQLite-қа жүктеледі.',
        pipeline: 'Конвейер: NASA API → raw_data.csv → Kafka producer → Kafka consumer → Pandera тексеру → тазалау → SQLite',
      },
      smartStudy: {
        desc: 'Студенттердің өнімділігіне арналған веб-қосымша: тапсырмаларды жоспарлау, жазбалар, сабақтар мен емтихандардың кестесі, Pomodoro таймері және жаңбыр немесе lo-fi дыбыстарымен оқу.',
      },
      roblox: {
        desc: 'Playwright көмегімен Roblox ойындарының динамикалық чарттарын (трендтер, қазір ойнап жүргендер) сканерлейтін деректер жинау конвейері, содан кейін деректерді тазартып, дерекқорға жүктеу.',
      },
    },
  },
  plans: {
    title: 'Болашақ жоспарларым',
    lead: 'Әрі қарай қарай бағытталған мақсаттарым.',
    careerTitle: 'Кәсіби жолымды табу',
    careerText:
      'Шынайы жеке қызығушылық пен өз еркімнен туындайтын кәсіби жолды табу.',
    mastersTitle: 'Шетелде магистратура',
    mastersText:
      'Шетелдегі бизнес-мектепте магистратураға оқуға түсу — Қытайды, Италияны немесе АҚШ-ты қарастырамын.',
  },
  contact: {
    title: 'Байланыс',
    lead: 'Хабарласыңыз — жаңа адамдар мен идеяларға әрқашан ашықпын.',
    emailLabel: 'Электрондық пошта',
    copyEmail: 'E-mail көшіру',
    emailCopied: 'Электрондық пошта мекенжайы көшірілді.',
    emailCopyFailed: 'Мекенжайды көшіру мүмкін болмады. Қолмен көшіріңіз.',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    privacyNote: 'Сайт деректерді қалай өңдейтіні туралы',
    privacyLink: 'құпиялық бетінде жазылған',
  },
  footer: {
    built: 'Vite және таза JavaScript арқылы жасалған. Cookies және трекерлер жоқ.',
    privacy: 'Құпиялық',
    privacyBack: 'Портфолиоға оралу',
  },
  privacy: {
    title: 'Құпиялық',
    updated: 'Соңғы жаңарту: 2026 жылғы желтоқсан',
    p1:
      'Бұл — Ақниет Барақханның жеке оқу-портфолио сайты. Мұнда тек оқу және портфолио ақпараты жарияланады: білім, аяқталған курстар, қызығушылықтар, сүйікті кітаптар мен музыка, жетістіктер, жобалар және байланысқа арналған ашық сілтемелер.',
    p2:
      'Жеке деректер мүлде жиналмайды. Сайт cookies, аналитика, жарнама немесе үшінші тараптың трекер скрипттерін қолданбайды. Байланыс формасы да, серверлік деректер сақтауы да жоқ.',
    p3:
      'Құрылғыңызда тек таңдалған интерфейс тілі (KK, RU немесе EN) сақталады. Ол браузердің жергілікті жадында "lang" кілтімен сақталады, сайт келесі жолы сол тілде ашылуы үшін. Оны кез келген уақытта браузердегі сайт деректерін тазартып өшіре аласыз.',
    p4:
      'Студенттік нөмір, телефон, үй мекенжайы немесе бағалар осы сайттың еш жерінде жарияланбайды.',
  },
}
