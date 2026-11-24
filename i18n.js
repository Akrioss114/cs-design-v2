/**
 * i18n — Language switching for CS. website
 * Supports: EN (default), RU
 */
const translations = {
  en: {
    // Header
    "nav.about": "About Us",
    "nav.focus": "Our Focus",
    "nav.work": "Our Work",
    "nav.process": "Our Process",
    "nav.contact": "Contact Us",
    "nav.cta": "Let's talk",

    // Hero
    "hero.title": "Kick Off Your<br><span class=\"text-accent\">Creative Journey</span>",
    "hero.subtitle": "We craft immersive digital experiences and delightful products<br class=\"hide-mobile\">for companies who dare to stand out.",
    "hero.btn.primary": "Launch new design",
    "hero.btn.outline": "Check out our work",

    // About
    "about.title": "About us",
    "about.p1": "We help companies build <strong>strong</strong>, <strong>cohesive brands</strong> from the ground up, and redesign those that are ready to level up.",
    "about.p2": "Our approach is <strong>holistic</strong>: strategy, identity, digital products, and ongoing support all under one roof.",
    "about.p3": "We start with your <strong>business goals</strong>, not just a design brief. Whether it\u2019s launching a new product, increasing conversion, or sharpening your positioning, we treat <strong>design as a tool</strong> to get you there.",

    // Services
    "services.title": "What we do <span class=\"text-accent\">best</span>",
    "services.subtitle": "From strategic vision to pixel-perfect execution, we deliver end-to-end brand experiences that drive clarity, traction, and growth.",
    "service.1.title": "Brand Strategy",
    "service.1.text": "Positioning, audience focus, tone of voice, and messaging foundations to cut through the noise and win hearts",
    "service.2.title": "Visual Identity",
    "service.2.text": "Logos, typography and style guides that feel cohesive, scale across channels, and make your brand instantly recognisable.",
    "service.3.title": "Web Design",
    "service.3.text": "From landing pages to multi-page websites, we design conversion-ready experiences that align with your business goals.",
    "service.4.title": "App Design",
    "service.4.text": "Web and native apps with human-centred interfaces that feel intuitive, frictionless, and simply delightful.",
    "service.5.title": "No-Code Development",
    "service.5.text": "We build and launch fast with scalable tools perfect for MVPs or brands that need control without the dev overhead.",
    "service.6.title": "Ongoing Support",
    "service.6.text": "Retainer-based creative partnerships to support your growth, refine your assets, and evolve with your audience.",

    // Portfolio
    "portfolio.title": "What we've <span class=\"text-accent\">built</span>",
    "portfolio.subtitle": "From full brand launches to fast-moving MVPs, our work is designed to perform across touchpoints and growth stages.",
    "project.1.title": "Advanced Analytics (SaaS) for Professional Football",
    "project.1.tag1": "App Design",
    "project.1.tag2": "Web App",
    "project.2.title": "Website Launch and Brand Concept for SportTech Startup",
    "project.2.tag1": "Brand Concept",
    "project.2.tag2": "Website Launch",
    "project.3.title": "Product Identity Design for FootballTech Startup",
    "project.3.tag1": "Brand Strategy",
    "project.3.tag2": "Visual Identity",
    "project.4.title": "KYC Form for Property Leasing Business in Dubai",
    "project.4.tag1": "Web Design",
    "project.4.tag2": "Forms",
    "project.5.title": "Landing page for new-age VC fund designed to improve conversion rates",
    "project.5.tag1": "Web Design",
    "project.5.tag2": "Landing Page",
    "project.6.title": "Website & Visual Identity for Research Institute",
    "project.6.tag1": "Web Design",
    "project.6.tag2": "Visual Identity",
    "project.7.title": "Print & Digital Guide for Grocery Loyalty Program",
    "project.7.tag1": "Editorial Design",
    "project.7.tag2": "Digital Guide",

    // Case CNIIME
    "case.cniime.back": "\u2190 Back to portfolio",
    "case.cniime.title": "Development of a <span class=\"text-accent\">website</span> and <span class=\"text-accent\">visual identity</span> for a research institute",
    "case.cniime.tag.site": "cniime.ru \u2197",
    "case.cniime.tag.multipage": "Multi-page website",
    "case.cniime.tag.identity": "Visual Identity",
    "case.cniime.problem.label": "PROBLEM",
    "case.cniime.problem.text": "CNIIME possesses a rich scientific and engineering heritage, a significant portfolio of developments and industry achievements. However, this information was fragmented and insufficiently represented in the digital space. The absence of a modern and structured online resource prevented the full disclosure of the institute\u2019s expertise, its technological legacy and investment potential.",
    "case.cniime.task.label": "TASK",
    "case.cniime.task.text": "It was necessary to create a modern and informative web resource that would systematically present the history, achievements and key developments of the institute, and also serve as a convenient entry point for strategic partners, investors and industry representatives.",
    "case.cniime.solution.label": "SOLUTION",
    "case.cniime.solution.text": "A multi-page website was developed that sequentially reveals key aspects of the institute\u2019s activities. Special attention was paid to the visual and content presentation \u2014 historical developments and industry awards are combined in a single narrative demonstrating CNIIME\u2019s contribution to the development of forestry equipment technologies.",
    "case.cniime.sidebar": "Design Portfolio",
    "case.cniime.tag.identity2": "Visual Identity",
    "case.cniime.tag.multipage2": "Multi-page website",
    "case.cniime.tag.multipage3": "Multi-page website",
    "case.cniime.tag.multipage4": "Multi-page website",

    // Case Loyalty Guide
    "case.loyalty.back": "← Back to portfolio",
    "case.loyalty.title": "Design of a <span class=\"text-accent\">print</span><br>and <span class=\"text-accent\">digital guide</span> for a grocery retailer loyalty program",
    "case.loyalty.tag.program": "Loyalty Program",
    "case.loyalty.tag.print": "Print Design",
    "case.loyalty.tag.digital": "Digital Guide",
    "case.loyalty.tag.communication": "Content and communication",
    "case.loyalty.problem.label": "PROBLEM",
    "case.loyalty.problem.text": "The grocery chain launched an online store and was preparing to start its loyalty program, but customers had no clear understanding of how bonuses worked or why they should join. There were no materials explaining how to use the program, accumulate points, and spend them.",
    "case.loyalty.task.label": "TASK",
    "case.loyalty.task.text": "Create a clear and visually cohesive loyalty program guide that works equally well in digital and print formats. The material had to explain the bonus mechanics and the benefits of joining while preserving the brand style.",
    "case.loyalty.solution.label": "SOLUTION",
    "case.loyalty.solution.text": "We designed a leaflet-style guide with a concise structure and a strong focus on visual communication. Illustrations, pictograms, and a clear text hierarchy make the content easy to scan, while the adapted digital and print versions provide a unified loyalty-program experience across all brand touchpoints.",
    "case.loyalty.sidebar": "Design Portfolio",
    "case.loyalty.compare.original": "Original design provided by client",
    "case.loyalty.compare.front.tag": "Guide redesign",
    "case.loyalty.compare.front.title": "Front side: from client draft to a cleaner branded layout",
    "case.loyalty.compare.front.caption": "Redesigned guide (front side)",
    "case.loyalty.compare.back.tag": "Back side redesign",
    "case.loyalty.compare.back.title": "Back side: the same message, but easier to understand in seconds",
    "case.loyalty.compare.back.caption": "Redesigned guide (back side)",
    "case.loyalty.website.tag": "Website integration",
    "case.loyalty.website.title": "The redesigned guide was embedded into the client website as a clear loyalty-program landing page",

    // Case Football Analytics
    "case.analytics.back": "← Back to portfolio",
    "case.analytics.title": "<span>Design</span> and <span>development</span> of a sports analytics web application",
    "case.analytics.tag.ui": "UI/UX design",
    "case.analytics.tag.system": "Design system",
    "case.analytics.tag.dev": "Web development",
    "case.analytics.problem.label": "PROBLEM",
    "case.analytics.problem.text": "The product was a highly specialized service for professional football clubs, operating with a large volume of complex analytical data. At the same time, there was no developed concept, user scenarios, or visual language that could make this data clear and easy to perceive.",
    "case.analytics.task.label": "TASK",
    "case.analytics.task.text": "It was necessary to design and implement a web application from scratch, providing intuitive and visual representation of a large dataset. The key goal was to simplify complex analytics and adapt the interface to the needs of professional clubs.",
    "case.analytics.solution.label": "SOLUTION",
    "case.analytics.solution.text": "We carried out end-to-end product work: from concept and user scenarios to detailed wireframes and interfaces. A scalable design system was created to keep the interface consistent. More than 500 layouts were designed for different user flows, while frontend and backend development brought the product to a working state.",
    "case.analytics.showcase.ui": "User interface and visual element examples",
    "case.analytics.showcase.screens": "Team, match, and player analytics screens",
    "case.analytics.showcase.flows": "User scenario examples",

    // Case SportTech Startup
    "case.sporttech.back": "← Back to portfolio",
    "case.sporttech.title": "Design of a <span>brand concept</span> and <span>website development</span> for a SportTech startup",
    "case.sporttech.tag.site": "bayes-technology.ru",
    "case.sporttech.tag.website": "Multi-page website",
    "case.sporttech.tag.identity": "Identity",
    "case.sporttech.problem.label": "PROBLEM",
    "case.sporttech.problem.text": "The startup was at an early stage and did not have a formed visual identity or coherent positioning. The lack of a unified brand and presentation materials made it harder to communicate the product value, reduced recognition, and complicated interaction with investors, partners, and the market.",
    "case.sporttech.task.label": "TASK",
    "case.sporttech.task.text": "Create a complete brand ecosystem that would shape clear startup positioning, visually differentiate it from competitors, and provide effective tools for communication with investors, partners, and product users.",
    "case.sporttech.solution.label": "SOLUTION",
    "case.sporttech.solution.text": "We developed a visual identity, including a brand concept and a separate sub-brand for the flagship product. Based on it, presentation materials and pitch decks were created for a clear and convincing product story. A modern multi-page website was also designed to structure company information and strengthen its digital presence.",
    "case.sporttech.showcase.website": "Multi-page website",
    "case.sporttech.showcase.mainBrand": "Brand identity and presentation materials for the main brand",
    "case.sporttech.showcase.subBrand": "Brand identity and presentation materials for the flagship product",

    // Process
    "process.title": "How we <span class=\"text-accent\">make it happen</span>",
    "process.subtitle": "We keep things lean, collaborative, and focused on what matters: <strong>results</strong>.",
    "step.1.title": "Discover &amp; Define",
    "step.1.text": "We dig deep into your business, audience, and goals, then align on what success looks like. This is where strategy takes shape.",
    "step.2.title": "Design the System",
    "step.2.text": "We translate strategy into a scalable design system \u2013 one that looks sharp, feels right, and works across all touchpoints.",
    "step.3.title": "Build &amp; Launch",
    "step.3.text": "We bring everything to life, quickly and cleanly. Whether it\u2019s no-code or custom, we build with growth, performance, and flexibility in mind.",
    "step.4.title": "Evolve &amp; Support",
    "step.4.text": "Design isn\u2019t a one-and-done. We partner with you to iterate, improve, and keep your brand sharp as you grow and your business needs evolve.",

    // CTA
    "cta.title": "Let's build something <span class=\"text-accent\">remarkable</span>",
    "cta.subtitle": "Tell us about your vision and we\u2019ll get back with 24 hours.",
    "cta.btn": "Book intro call",

    // Footer
    "footer.tagline": "Your design partner for bold brand launches, smart product design, and scalable web builds.",
    "footer.col1.title": "About Us",
    "footer.col1.link1": "Our Focus",
    "footer.col1.link2": "Our Work",
    "footer.col1.link3": "Our Process",
    "footer.col2.title": "Contact Us",
    "footer.col2.link1": "Email: email@gmail.com",
    "footer.col2.link2": "Tel: +7 (985) 123-45-67",
    "footer.col2.link3": "Telegram: @crazysteaks",
    "footer.col3.title": "Follow Us",
    "footer.copyright": "\u00a9 2026 CS. Ltd. All Rights Reserved.",
    "footer.privacy": "Privacy Policy",

    // Modals
    "modal.contact.title": "Get in touch",
    "modal.contact.subtitle": "Tell us about your project and we\u2019ll get back within 24 hours.",
    "modal.contact.name": "Your name",
    "modal.contact.email": "Email address",
    "modal.contact.message": "Tell us about your project...",
    "modal.contact.submit": "Send message",
    "modal.contact.success": "Thank you! We\u2019ll be in touch soon.",

    "modal.portfolio.title": "Our Work",
    "modal.portfolio.text": "We\u2019ve helped startups and established brands build digital products that drive results. From SaaS platforms to brand identities \u2014 explore our portfolio below.",
    "modal.portfolio.btn": "View projects"
  },

  ru: {
    // Header
    "nav.about": "\u041e \u043d\u0430\u0441",
    "nav.focus": "\u0423\u0441\u043b\u0443\u0433\u0438",
    "nav.work": "\u041f\u043e\u0440\u0442\u0444\u043e\u043b\u0438\u043e",
    "nav.process": "\u041f\u0440\u043e\u0446\u0435\u0441\u0441",
    "nav.contact": "\u041a\u043e\u043d\u0442\u0430\u043a\u0442\u044b",
    "nav.cta": "\u0421\u0432\u044f\u0437\u0430\u0442\u044c\u0441\u044f",

    // Hero
    "hero.title": "\u041d\u0430\u0447\u043d\u0438\u0442\u0435 \u0441\u0432\u043e\u0439<br><span class=\"text-accent\">\u0442\u0432\u043e\u0440\u0447\u0435\u0441\u043a\u0438\u0439 \u043f\u0443\u0442\u044c</span>",
    "hero.subtitle": "\u041c\u044b \u0441\u043e\u0437\u0434\u0430\u0451\u043c \u0432\u043f\u0435\u0447\u0430\u0442\u043b\u044f\u044e\u0449\u0438\u0439 \u0446\u0438\u0444\u0440\u043e\u0432\u043e\u0439 \u043e\u043f\u044b\u0442 \u0438 \u043f\u0440\u043e\u0434\u0443\u043a\u0442\u044b<br class=\"hide-mobile\">\u0434\u043b\u044f \u043a\u043e\u043c\u043f\u0430\u043d\u0438\u0439, \u043a\u043e\u0442\u043e\u0440\u044b\u0435 \u0445\u043e\u0442\u044f\u0442 \u0432\u044b\u0434\u0435\u043b\u044f\u0442\u044c\u0441\u044f.",
    "hero.btn.primary": "\u0417\u0430\u043f\u0443\u0441\u0442\u0438\u0442\u044c \u0434\u0438\u0437\u0430\u0439\u043d",
    "hero.btn.outline": "\u041f\u043e\u0441\u043c\u043e\u0442\u0440\u0435\u0442\u044c \u0440\u0430\u0431\u043e\u0442\u044b",

    // About
    "about.title": "\u041e \u043d\u0430\u0441",
    "about.p1": "\u041c\u044b \u043f\u043e\u043c\u043e\u0433\u0430\u0435\u043c \u043a\u043e\u043c\u043f\u0430\u043d\u0438\u044f\u043c \u0441\u043e\u0437\u0434\u0430\u0432\u0430\u0442\u044c <strong>\u0441\u0438\u043b\u044c\u043d\u044b\u0435</strong>, <strong>\u0446\u0435\u043b\u043e\u0441\u0442\u043d\u044b\u0435 \u0431\u0440\u0435\u043d\u0434\u044b</strong> \u0441 \u043d\u0443\u043b\u044f \u0438 \u043f\u0435\u0440\u0435\u0440\u0430\u0431\u0430\u0442\u044b\u0432\u0430\u0442\u044c \u0442\u0435, \u043a\u043e\u0442\u043e\u0440\u044b\u0435 \u0433\u043e\u0442\u043e\u0432\u044b \u043a \u043d\u043e\u0432\u043e\u043c\u0443 \u0443\u0440\u043e\u0432\u043d\u044e.",
    "about.p2": "\u041d\u0430\u0448 \u043f\u043e\u0434\u0445\u043e\u0434 \u2014 <strong>\u043a\u043e\u043c\u043f\u043b\u0435\u043a\u0441\u043d\u044b\u0439</strong>: \u0441\u0442\u0440\u0430\u0442\u0435\u0433\u0438\u044f, \u0430\u0439\u0434\u0435\u043d\u0442\u0438\u043a\u0430, \u0446\u0438\u0444\u0440\u043e\u0432\u044b\u0435 \u043f\u0440\u043e\u0434\u0443\u043a\u0442\u044b \u0438 \u043f\u043e\u0441\u0442\u043e\u044f\u043d\u043d\u0430\u044f \u043f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0430 \u043f\u043e\u0434 \u043e\u0434\u043d\u043e\u0439 \u043a\u0440\u044b\u0448\u0435\u0439.",
    "about.p3": "\u041c\u044b \u043d\u0430\u0447\u0438\u043d\u0430\u0435\u043c \u0441 \u0432\u0430\u0448\u0438\u0445 <strong>\u0431\u0438\u0437\u043d\u0435\u0441-\u0446\u0435\u043b\u0435\u0439</strong>, \u0430 \u043d\u0435 \u043f\u0440\u043e\u0441\u0442\u043e \u0441 \u0431\u0440\u0438\u0444\u0430. \u0417\u0430\u043f\u0443\u0441\u043a \u043d\u043e\u0432\u043e\u0433\u043e \u043f\u0440\u043e\u0434\u0443\u043a\u0442\u0430, \u0440\u043e\u0441\u0442 \u043a\u043e\u043d\u0432\u0435\u0440\u0441\u0438\u0438 \u0438\u043b\u0438 \u0443\u0441\u0438\u043b\u0435\u043d\u0438\u0435 \u043f\u043e\u0437\u0438\u0446\u0438\u043e\u043d\u0438\u0440\u043e\u0432\u0430\u043d\u0438\u044f \u2014 \u043c\u044b \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u0443\u0435\u043c <strong>\u0434\u0438\u0437\u0430\u0439\u043d \u043a\u0430\u043a \u0438\u043d\u0441\u0442\u0440\u0443\u043c\u0435\u043d\u0442</strong> \u0434\u043b\u044f \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f \u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442\u0430.",

    // Services
    "services.title": "\u0427\u0442\u043e \u043c\u044b \u0434\u0435\u043b\u0430\u0435\u043c <span class=\"text-accent\">\u043b\u0443\u0447\u0448\u0435 \u0432\u0441\u0435\u0433\u043e</span>",
    "services.subtitle": "\u041e\u0442 \u0441\u0442\u0440\u0430\u0442\u0435\u0433\u0438\u0447\u0435\u0441\u043a\u043e\u0433\u043e \u0432\u0438\u0434\u0435\u043d\u0438\u044f \u0434\u043e \u043f\u0438\u043a\u0441\u0435\u043b\u044c\u043d\u043e\u0439 \u0442\u043e\u0447\u043d\u043e\u0441\u0442\u0438 \u2014 \u043c\u044b \u0441\u043e\u0437\u0434\u0430\u0451\u043c \u043a\u043e\u043c\u043f\u043b\u0435\u043a\u0441\u043d\u044b\u0439 \u0431\u0440\u0435\u043d\u0434-\u043e\u043f\u044b\u0442, \u043a\u043e\u0442\u043e\u0440\u044b\u0439 \u0434\u0430\u0451\u0442 \u044f\u0441\u043d\u043e\u0441\u0442\u044c, \u0442\u044f\u0433\u0443 \u0438 \u0440\u043e\u0441\u0442.",
    "service.1.title": "\u0411\u0440\u0435\u043d\u0434-\u0441\u0442\u0440\u0430\u0442\u0435\u0433\u0438\u044f",
    "service.1.text": "Позиционирование, аудитория, тон коммуникации и сообщения — чтобы пробиться сквозь шум.",
    "service.2.title": "\u0412\u0438\u0437\u0443\u0430\u043b\u044c\u043d\u0430\u044f \u0430\u0439\u0434\u0435\u043d\u0442\u0438\u043a\u0430",
    "service.2.text": "Логотипы, типографика и гайдлайны — целостные, масштабируемые и мгновенно узнаваемые.",
    "service.3.title": "\u0412\u0435\u0431-\u0434\u0438\u0437\u0430\u0439\u043d",
    "service.3.text": "Лендинги и многостраничные сайты с фокусом на конверсию и ваши бизнес-цели.",
    "service.4.title": "\u0414\u0438\u0437\u0430\u0439\u043d \u043f\u0440\u0438\u043b\u043e\u0436\u0435\u043d\u0438\u0439",
    "service.4.text": "Веб и мобильные приложения с интуитивными, лёгкими и приятными интерфейсами.",
    "service.5.title": "No-Code \u0440\u0430\u0437\u0440\u0430\u0431\u043e\u0442\u043a\u0430",
    "service.5.text": "Быстрый запуск на no-code платформах — идеально для MVP и контроля без лишних затрат.",
    "service.6.title": "\u041f\u043e\u0441\u0442\u043e\u044f\u043d\u043d\u0430\u044f \u043f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0430",
    "service.6.text": "Партнёрство на ретейнере: поддержка роста, обновление материалов и развитие бренда.",

    // Portfolio
    "portfolio.title": "\u0427\u0442\u043e \u043c\u044b <span class=\"text-accent\">\u0441\u043e\u0437\u0434\u0430\u043b\u0438</span>",
    "portfolio.subtitle": "\u041e\u0442 \u043f\u043e\u043b\u043d\u043e\u0433\u043e \u0437\u0430\u043f\u0443\u0441\u043a\u0430 \u0431\u0440\u0435\u043d\u0434\u043e\u0432 \u0434\u043e \u0431\u044b\u0441\u0442\u0440\u044b\u0445 MVP \u2014 \u043d\u0430\u0448\u0438 \u0440\u0430\u0431\u043e\u0442\u044b \u0441\u043e\u0437\u0434\u0430\u043d\u044b \u0434\u043b\u044f \u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442\u0430 \u043d\u0430 \u0432\u0441\u0435\u0445 \u0442\u043e\u0447\u043a\u0430\u0445 \u043a\u043e\u043d\u0442\u0430\u043a\u0442\u0430.",
    "project.1.title": "\u041f\u0440\u043e\u0434\u0432\u0438\u043d\u0443\u0442\u0430\u044f \u0430\u043d\u0430\u043b\u0438\u0442\u0438\u043a\u0430 (SaaS) \u0434\u043b\u044f \u043f\u0440\u043e\u0444\u0435\u0441\u0441\u0438\u043e\u043d\u0430\u043b\u044c\u043d\u043e\u0433\u043e \u0444\u0443\u0442\u0431\u043e\u043b\u0430",
    "project.1.tag1": "\u0414\u0438\u0437\u0430\u0439\u043d \u043f\u0440\u0438\u043b\u043e\u0436\u0435\u043d\u0438\u0439",
    "project.1.tag2": "\u0412\u0435\u0431-\u043f\u0440\u0438\u043b\u043e\u0436\u0435\u043d\u0438\u0435",
    "project.2.title": "Запуск сайта и разработка бренд-концепции для СпортТех стартапа",
    "project.2.tag1": "Бренд-концепция",
    "project.2.tag2": "Запуск сайта",
    "project.3.title": "\u0414\u0438\u0437\u0430\u0439\u043d \u0430\u0439\u0434\u0435\u043d\u0442\u0438\u043a\u0438 \u043f\u0440\u043e\u0434\u0443\u043a\u0442\u0430 \u0434\u043b\u044f \u0444\u0443\u0442\u0431\u043e\u043b\u044c\u043d\u043e\u0433\u043e \u0441\u0442\u0430\u0440\u0442\u0430\u043f\u0430",
    "project.3.tag1": "\u0411\u0440\u0435\u043d\u0434-\u0441\u0442\u0440\u0430\u0442\u0435\u0433\u0438\u044f",
    "project.3.tag2": "\u0412\u0438\u0437\u0443\u0430\u043b\u044c\u043d\u0430\u044f \u0430\u0439\u0434\u0435\u043d\u0442\u0438\u043a\u0430",
    "project.4.title": "KYC-\u0444\u043e\u0440\u043c\u0430 \u0434\u043b\u044f \u043b\u0438\u0437\u0438\u043d\u0433\u043e\u0432\u043e\u0439 \u043a\u043e\u043c\u043f\u0430\u043d\u0438\u0438 \u0432 \u0414\u0443\u0431\u0430\u0435",
    "project.4.tag1": "\u0412\u0435\u0431-\u0434\u0438\u0437\u0430\u0439\u043d",
    "project.4.tag2": "\u0424\u043e\u0440\u043c\u044b",
    "project.5.title": "\u041b\u0435\u043d\u0434\u0438\u043d\u0433 \u0434\u043b\u044f \u0412\u041a-\u0444\u043e\u043d\u0434\u0430 \u043d\u043e\u0432\u043e\u0433\u043e \u043f\u043e\u043a\u043e\u043b\u0435\u043d\u0438\u044f \u0434\u043b\u044f \u043f\u043e\u0432\u044b\u0448\u0435\u043d\u0438\u044f \u043a\u043e\u043d\u0432\u0435\u0440\u0441\u0438\u0438",
    "project.5.tag1": "\u0412\u0435\u0431-\u0434\u0438\u0437\u0430\u0439\u043d",
    "project.5.tag2": "\u041b\u0435\u043d\u0434\u0438\u043d\u0433",
    "project.6.title": "Разработка вебсайта и визуальной айдентики для исследовательского института",
    "project.6.tag1": "Веб-дизайн",
    "project.6.tag2": "Айдентика",
    "project.7.title": "Печатный и цифровой гайд для программы лояльности продуктового ритейлера",
    "project.7.tag1": "Редакционный дизайн",
    "project.7.tag2": "Цифровой гайд",

    // Case CNIIME
    "case.cniime.back": "← Назад к портфолио",
    "case.cniime.title": "Разработка <span class=\"text-accent\">вебсайта</span> и <span class=\"text-accent\">визуальной айдентики</span> для исследовательского института",
    "case.cniime.tag.site": "cniime.ru ↗",
    "case.cniime.tag.multipage": "Многостраничный сайт",
    "case.cniime.tag.identity": "Айдентика",
    "case.cniime.problem.label": "ПРОБЛЕМА",
    "case.cniime.problem.text": "ЦНИИМЭ обладает богатой научной и инженерной историей, значительным портфелем разработок и отраслевых достижений. Однако эта информация была разрозненной и недостаточно представленной в цифровом пространстве. Отсутствие современного и структурированного онлайн-ресурса не позволяло в полной мере раскрыть масштаб экспертизы института, его технологическое наследие и инвестиционный потенциал.",
    "case.cniime.task.label": "ЗАДАЧА",
    "case.cniime.task.text": "Необходимо было создать современный и информативный веб-ресурс, который системно представит историю, достижения и ключевые разработки института, а также станет удобной точкой входа для стратегических партнёров, инвесторов и представителей отрасли.",
    "case.cniime.solution.label": "РЕШЕНИЕ",
    "case.cniime.solution.text": "Был разработан многостраничний сайт, позволяющий последовательно раскрыть ключевые аспекты деятельности института. Особое внимание было уделено визуальной и контентной подаче — исторические разработки и отраслевые награды объединены в единый нарратив, демонстрирующий вклад ЦНИИМЭ в развитие технологий лесозаготовительной техники.",
    "case.cniime.sidebar": "Дизайн Портфолио",
    "case.cniime.tag.identity2": "Визуальная айдентика",
    "case.cniime.tag.multipage2": "Многостраничный сайт",
    "case.cniime.tag.multipage3": "Многостраничный сайт",
    "case.cniime.tag.multipage4": "Многостраничный сайт",

    // Case Loyalty Guide
    "case.loyalty.back": "← Назад к портфолио",
    "case.loyalty.title": "Дизайн <span class=\"text-accent\">печатного</span><br>и <span class=\"text-accent\">цифрового гайда</span> для программы лояльности продуктового ритейлера",
    "case.loyalty.tag.program": "Программа лояльности",
    "case.loyalty.tag.print": "Печатный дизайн",
    "case.loyalty.tag.digital": "Цифровой гайд",
    "case.loyalty.tag.communication": "Контент и коммуникация",
    "case.loyalty.problem.label": "ПРОБЛЕМА",
    "case.loyalty.problem.text": "Продуктовая сеть запустила онлайн-магазин и готовилась к старту программы лояльности, но покупатели не имели чёткого представления о механике бонусов и преимуществах участия. Отсутствовали материалы, которые могли бы рассказать, как пользоваться программой, копить и тратить бонусы.",
    "case.loyalty.task.label": "ЗАДАЧА",
    "case.loyalty.task.text": "Создать понятный и визуально целостный гайд по программе лояльности, который одинаково хорошо воспринимается в онлайн-версии и в печатном виде. Материал должен объяснять механику бонусов и преимущества участия, сохраняя фирменный стиль бренда.",
    "case.loyalty.solution.label": "РЕШЕНИЕ",
    "case.loyalty.solution.text": "Мы разработали инструкцию-листовку с лаконичной структурой и акцентом на визуальные элементы. Иллюстрации, пиктограммы и иерархия текста помогают быстро считывать информацию, а адаптация под цифровой и печатный форматы обеспечивает единый опыт взаимодействия с программой лояльности во всех точках контакта бренда.",
    "case.loyalty.sidebar": "Дизайн Портфолио",
    "case.loyalty.compare.original": "Исходный дизайн, предоставленный клиентом",
    "case.loyalty.compare.front.tag": "Редизайн гайда",
    "case.loyalty.compare.front.title": "Лицевая сторона: от клиентского макета к более чистой и брендированной подаче",
    "case.loyalty.compare.front.caption": "Переработанный дизайн (лицевая сторона)",
    "case.loyalty.compare.back.tag": "Редизайн оборота",
    "case.loyalty.compare.back.title": "Обратная сторона: тот же смысл, но гораздо быстрее считывается пользователем",
    "case.loyalty.compare.back.caption": "Переработанный дизайн (обратная сторона)",
    "case.loyalty.website.tag": "Интеграция на сайт",
    "case.loyalty.website.title": "Обновлённый гайд был встроен на сайт клиента как понятная посадочная страница программы лояльности",

    // Case Football Analytics
    "case.analytics.back": "← Назад к портфолио",
    "case.analytics.title": "<span>Дизайн</span> и <span>разработка</span> веб-приложения спортивной аналитики",
    "case.analytics.tag.ui": "UI/UX дизайн",
    "case.analytics.tag.system": "Дизайн-система",
    "case.analytics.tag.dev": "Веб-разработка",
    "case.analytics.problem.label": "ПРОБЛЕМА",
    "case.analytics.problem.text": "Продукт представлял собой высокоспециализированный сервис для профессиональных футбольных клубов, работающий с большим объёмом сложных аналитических данных. При этом отсутствовали проработанная концепция, пользовательские сценарии и визуальный язык, способный сделать эти данные понятными и удобными для восприятия.",
    "case.analytics.task.label": "ЗАДАЧА",
    "case.analytics.task.text": "Необходимо было спроектировать и реализовать веб-приложение с нуля, обеспечив интуитивную и наглядную визуализацию большого массива данных. Важно было упростить восприятие сложной аналитики, адаптировав интерфейс под задачи профессиональных клубов.",
    "case.analytics.solution.label": "РЕШЕНИЕ",
    "case.analytics.solution.text": "Была проведена комплексная работа по созданию продукта: от проработки концепции и пользовательских сценариев до разработки детализированных вайрфреймов и интерфейсов. Сформирована масштабируемая дизайн-система, обеспечивающая консистентность интерфейса. В рамках проекта было создано более 500 макетов, отражающих различные пользовательские флоу и сценарии. Параллельно реализована фронтенд- и бэкенд-разработка, что позволило довести продукт до рабочего состояния.",
    "case.analytics.showcase.ui": "Примеры пользовательского интерфейса и визуальных элементов",
    "case.analytics.showcase.screens": "Экраны командной, матчевой и игровой аналитики",
    "case.analytics.showcase.flows": "Примеры пользовательских сценариев",

    // Case SportTech Startup
    "case.sporttech.back": "← Назад к портфолио",
    "case.sporttech.title": "Дизайн <span>бренд-концепции</span> и разработка <span>вебсайта</span> для СпортТех стартапа",
    "case.sporttech.tag.site": "bayes-technology.ru",
    "case.sporttech.tag.website": "Многостраничный сайт",
    "case.sporttech.tag.identity": "Айдентика",
    "case.sporttech.problem.label": "ПРОБЛЕМА",
    "case.sporttech.problem.text": "Стартап находился на ранней стадии развития и не имел сформированной визуальной идентичности и целостного позиционирования. Отсутствие единого бренда и презентационных материалов затрудняло коммуникацию ценности продукта, снижало узнаваемость и усложняло взаимодействие с инвесторами, партнёрами и рынком в целом.",
    "case.sporttech.task.label": "ЗАДАЧА",
    "case.sporttech.task.text": "Необходимо было создать целостную брендовую экосистему, которая сформирует чёткое позиционирование стартапа, визуально выделит его на фоне конкурентов, а также обеспечит эффективные инструменты для коммуникации с инвесторами, партнёрами и пользователями продукта.",
    "case.sporttech.solution.label": "РЕШЕНИЕ",
    "case.sporttech.solution.text": "Была разработана визуальная айдентика, включающая бренд-концепцию и отдельный суббренд для флагманского продукта. На её основе сформированы презентационные материалы и питч-деки, обеспечивающие ясную и убедительную подачу продукта. Дополнительно был создан современный многостраничный сайт, структурирующий информацию о компании и усиливающий её присутствие в цифровой среде.",
    "case.sporttech.showcase.website": "Многостраничный сайт",
    "case.sporttech.showcase.mainBrand": "Бренд-айдентика и презентационные материалы основного бренда",
    "case.sporttech.showcase.subBrand": "Бренд-айдентика и презентационные материалы флагманского продукта",

    // Process
    "process.title": "\u041a\u0430\u043a \u043c\u044b <span class=\"text-accent\">\u044d\u0442\u043e \u0434\u0435\u043b\u0430\u0435\u043c</span>",
    "process.subtitle": "\u041c\u044b \u0440\u0430\u0431\u043e\u0442\u0430\u0435\u043c \u043a\u043e\u043c\u043f\u0430\u043a\u0442\u043d\u043e, \u0441\u043e\u0432\u043c\u0435\u0441\u0442\u043d\u043e \u0438 \u0441 \u0444\u043e\u043a\u0443\u0441\u043e\u043c \u043d\u0430 \u0433\u043b\u0430\u0432\u043d\u043e\u043c: <strong>\u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442</strong>.",
    "step.1.title": "\u0418\u0441\u0441\u043b\u0435\u0434\u043e\u0432\u0430\u043d\u0438\u0435",
    "step.1.text": "\u041c\u044b \u0433\u043b\u0443\u0431\u043e\u043a\u043e \u043f\u043e\u0433\u0440\u0443\u0436\u0430\u0435\u043c\u0441\u044f \u0432 \u0432\u0430\u0448 \u0431\u0438\u0437\u043d\u0435\u0441, \u0430\u0443\u0434\u0438\u0442\u043e\u0440\u0438\u044e \u0438 \u0446\u0435\u043b\u0438, \u0430 \u0437\u0430\u0442\u0435\u043c \u0441\u043e\u0433\u043b\u0430\u0441\u043e\u0432\u044b\u0432\u0430\u0435\u043c, \u043a\u0430\u043a \u0432\u044b\u0433\u043b\u044f\u0434\u0438\u0442 \u0443\u0441\u043f\u0435\u0445. \u0417\u0434\u0435\u0441\u044c \u0444\u043e\u0440\u043c\u0438\u0440\u0443\u0435\u0442\u0441\u044f \u0441\u0442\u0440\u0430\u0442\u0435\u0433\u0438\u044f.",
    "step.2.title": "\u0414\u0438\u0437\u0430\u0439\u043d-\u0441\u0438\u0441\u0442\u0435\u043c\u0430",
    "step.2.text": "\u041c\u044b \u043f\u0440\u0435\u0432\u0440\u0430\u0449\u0430\u0435\u043c \u0441\u0442\u0440\u0430\u0442\u0435\u0433\u0438\u044e \u0432 \u043c\u0430\u0441\u0448\u0442\u0430\u0431\u0438\u0440\u0443\u0435\u043c\u0443\u044e \u0434\u0438\u0437\u0430\u0439\u043d-\u0441\u0438\u0441\u0442\u0435\u043c\u0443 \u2014 \u043e\u043d\u0430 \u0432\u044b\u0433\u043b\u044f\u0434\u0438\u0442 \u0447\u0451\u0442\u043a\u043e, \u043e\u0449\u0443\u0449\u0430\u0435\u0442\u0441\u044f \u043f\u0440\u0430\u0432\u0438\u043b\u044c\u043d\u043e \u0438 \u0440\u0430\u0431\u043e\u0442\u0430\u0435\u0442 \u043d\u0430 \u0432\u0441\u0435\u0445 \u0442\u043e\u0447\u043a\u0430\u0445 \u043a\u043e\u043d\u0442\u0430\u043a\u0442\u0430.",
    "step.3.title": "\u0420\u0430\u0437\u0440\u0430\u0431\u043e\u0442\u043a\u0430 \u0438 \u0437\u0430\u043f\u0443\u0441\u043a",
    "step.3.text": "\u041c\u044b \u0432\u043e\u043f\u043b\u043e\u0449\u0430\u0435\u043c \u0432\u0441\u0451 \u0432 \u0436\u0438\u0437\u043d\u044c \u0431\u044b\u0441\u0442\u0440\u043e \u0438 \u0447\u0438\u0441\u0442\u043e. No-code \u0438\u043b\u0438 \u043a\u0430\u0441\u0442\u043e\u043c \u2014 \u043c\u044b \u0441\u0442\u0440\u043e\u0438\u043c \u0441 \u0444\u043e\u043a\u0443\u0441\u043e\u043c \u043d\u0430 \u0440\u043e\u0441\u0442, \u043f\u0440\u043e\u0438\u0437\u0432\u043e\u0434\u0438\u0442\u0435\u043b\u044c\u043d\u043e\u0441\u0442\u044c \u0438 \u0433\u0438\u0431\u043a\u043e\u0441\u0442\u044c.",
    "step.4.title": "\u0420\u0430\u0437\u0432\u0438\u0442\u0438\u0435 \u0438 \u043f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0430",
    "step.4.text": "\u0414\u0438\u0437\u0430\u0439\u043d \u2014 \u044d\u0442\u043e \u043d\u0435 \u0440\u0430\u0437\u043e\u0432\u0430\u044f \u0437\u0430\u0434\u0430\u0447\u0430. \u041c\u044b \u0441\u043e\u0442\u0440\u0443\u0434\u043d\u0438\u0447\u0430\u0435\u043c \u0441 \u0432\u0430\u043c\u0438, \u0447\u0442\u043e\u0431\u044b \u0438\u0442\u0435\u0440\u0438\u0440\u043e\u0432\u0430\u0442\u044c, \u0443\u043b\u0443\u0447\u0448\u0430\u0442\u044c \u0438 \u0434\u0435\u0440\u0436\u0430\u0442\u044c \u0432\u0430\u0448 \u0431\u0440\u0435\u043d\u0434 \u043e\u0441\u0442\u0440\u044b\u043c \u043f\u043e \u043c\u0435\u0440\u0435 \u0440\u043e\u0441\u0442\u0430 \u0431\u0438\u0437\u043d\u0435\u0441\u0430.",

    // CTA
    "cta.title": "\u0414\u0430\u0432\u0430\u0439\u0442\u0435 \u0441\u043e\u0437\u0434\u0430\u0434\u0438\u043c \u0447\u0442\u043e-\u0442\u043e <span class=\"text-accent\">\u0432\u044b\u0434\u0430\u044e\u0449\u0435\u0435\u0441\u044f</span>",
    "cta.subtitle": "\u0420\u0430\u0441\u0441\u043a\u0430\u0436\u0438\u0442\u0435 \u043e \u0432\u0430\u0448\u0435\u043c \u0432\u0438\u0434\u0435\u043d\u0438\u0438, \u0438 \u043c\u044b \u043e\u0442\u0432\u0435\u0442\u0438\u043c \u0432 \u0442\u0435\u0447\u0435\u043d\u0438\u0435 24 \u0447\u0430\u0441\u043e\u0432.",
    "cta.btn": "\u0417\u0430\u043f\u0438\u0441\u0430\u0442\u044c\u0441\u044f \u043d\u0430 \u0437\u0432\u043e\u043d\u043e\u043a",

    // Footer
    "footer.tagline": "\u0412\u0430\u0448 \u0434\u0438\u0437\u0430\u0439\u043d-\u043f\u0430\u0440\u0442\u043d\u0451\u0440 \u0434\u043b\u044f \u044f\u0440\u043a\u0438\u0445 \u0437\u0430\u043f\u0443\u0441\u043a\u043e\u0432 \u0431\u0440\u0435\u043d\u0434\u043e\u0432, \u0443\u043c\u043d\u043e\u0433\u043e \u043f\u0440\u043e\u0434\u0443\u043a\u0442\u043e\u0432\u043e\u0433\u043e \u0434\u0438\u0437\u0430\u0439\u043d\u0430 \u0438 \u043c\u0430\u0441\u0448\u0442\u0430\u0431\u0438\u0440\u0443\u0435\u043c\u043e\u0439 \u0432\u0435\u0431-\u0440\u0430\u0437\u0440\u0430\u0431\u043e\u0442\u043a\u0438.",
    "footer.col1.title": "\u041e \u043d\u0430\u0441",
    "footer.col1.link1": "\u0423\u0441\u043b\u0443\u0433\u0438",
    "footer.col1.link2": "\u041f\u043e\u0440\u0442\u0444\u043e\u043b\u0438\u043e",
    "footer.col1.link3": "\u041f\u0440\u043e\u0446\u0435\u0441\u0441",
    "footer.col2.title": "\u041a\u043e\u043d\u0442\u0430\u043a\u0442\u044b",
    "footer.col2.link1": "Email: email@gmail.com",
    "footer.col2.link2": "\u0422\u0435\u043b: +7 (985) 123-45-67",
    "footer.col2.link3": "Telegram: @crazysteaks",
    "footer.col3.title": "\u041c\u044b \u0432 \u0441\u043e\u0446\u0441\u0435\u0442\u044f\u0445",
    "footer.copyright": "\u00a9 2026 CS. Ltd. \u0412\u0441\u0435 \u043f\u0440\u0430\u0432\u0430 \u0437\u0430\u0449\u0438\u0449\u0435\u043d\u044b.",
    "footer.privacy": "\u041f\u043e\u043b\u0438\u0442\u0438\u043a\u0430 \u043a\u043e\u043d\u0444\u0438\u0434\u0435\u043d\u0446\u0438\u0430\u043b\u044c\u043d\u043e\u0441\u0442\u0438",

    // Modals
    "modal.contact.title": "\u0421\u0432\u044f\u0436\u0438\u0442\u0435\u0441\u044c \u0441 \u043d\u0430\u043c\u0438",
    "modal.contact.subtitle": "\u0420\u0430\u0441\u0441\u043a\u0430\u0436\u0438\u0442\u0435 \u043e \u0432\u0430\u0448\u0435\u043c \u043f\u0440\u043e\u0435\u043a\u0442\u0435, \u0438 \u043c\u044b \u043e\u0442\u0432\u0435\u0442\u0438\u043c \u0432 \u0442\u0435\u0447\u0435\u043d\u0438\u0435 24 \u0447\u0430\u0441\u043e\u0432.",
    "modal.contact.name": "\u0412\u0430\u0448\u0435 \u0438\u043c\u044f",
    "modal.contact.email": "Email",
    "modal.contact.message": "\u0420\u0430\u0441\u0441\u043a\u0430\u0436\u0438\u0442\u0435 \u043e \u0432\u0430\u0448\u0435\u043c \u043f\u0440\u043e\u0435\u043a\u0442\u0435...",
    "modal.contact.submit": "\u041e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c",
    "modal.contact.success": "\u0421\u043f\u0430\u0441\u0438\u0431\u043e! \u041c\u044b \u0441\u0432\u044f\u0436\u0435\u043c\u0441\u044f \u0441 \u0432\u0430\u043c\u0438 \u0432 \u0431\u043b\u0438\u0436\u0430\u0439\u0448\u0435\u0435 \u0432\u0440\u0435\u043c\u044f.",

    "modal.portfolio.title": "\u041d\u0430\u0448\u0438 \u0440\u0430\u0431\u043e\u0442\u044b",
    "modal.portfolio.text": "\u041c\u044b \u043f\u043e\u043c\u043e\u0433\u043b\u0438 \u0441\u0442\u0430\u0440\u0442\u0430\u043f\u0430\u043c \u0438 \u0441\u043e\u0441\u0442\u043e\u044f\u0432\u0448\u0438\u043c\u0441\u044f \u0431\u0440\u0435\u043d\u0434\u0430\u043c \u0441\u043e\u0437\u0434\u0430\u0442\u044c \u0446\u0438\u0444\u0440\u043e\u0432\u044b\u0435 \u043f\u0440\u043e\u0434\u0443\u043a\u0442\u044b, \u043a\u043e\u0442\u043e\u0440\u044b\u0435 \u043f\u0440\u0438\u043d\u043e\u0441\u044f\u0442 \u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442. \u041e\u0442 SaaS-\u043f\u043b\u0430\u0442\u0444\u043e\u0440\u043c \u0434\u043e \u0430\u0439\u0434\u0435\u043d\u0442\u0438\u043a\u0438 \u2014 \u0441\u043c\u043e\u0442\u0440\u0438\u0442\u0435 \u043d\u0430\u0448\u0435 \u043f\u043e\u0440\u0442\u0444\u043e\u043b\u0438\u043e \u043d\u0438\u0436\u0435.",
    "modal.portfolio.btn": "\u0421\u043c\u043e\u0442\u0440\u0435\u0442\u044c \u043f\u0440\u043e\u0435\u043a\u0442\u044b"
  }
};

// Placeholder translations (for input fields)
const placeholders = {
  en: {
    "modal.contact.name": "Your name",
    "modal.contact.email": "Email address",
    "modal.contact.message": "Tell us about your project..."
  },
  ru: {
    "modal.contact.name": "\u0412\u0430\u0448\u0435 \u0438\u043c\u044f",
    "modal.contact.email": "Email",
    "modal.contact.message": "\u0420\u0430\u0441\u0441\u043a\u0430\u0436\u0438\u0442\u0435 \u043e \u0432\u0430\u0448\u0435\u043c \u043f\u0440\u043e\u0435\u043a\u0442\u0435..."
  }
};

let currentLang = localStorage.getItem("cs-lang") || "en";

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("cs-lang", lang);

  const dict = lang === "ru" ? translations.ru : translations.en;
  const placeholderDict = lang === "ru" ? placeholders.ru : placeholders.en;

  // Update text elements
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  // Update HTML elements (with <strong>, <span>, <br>)
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  // Update placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (placeholderDict[key] !== undefined) {
      el.placeholder = placeholderDict[key];
    }
  });

  // Update lang switcher active state
  document.querySelectorAll(".lang-switcher__item").forEach(item => {
    item.classList.toggle("active", item.getAttribute("data-lang") === lang);
  });

  document.querySelectorAll("[data-en][data-ru]").forEach(el => {
    el.textContent = el.dataset[lang];
  });
  document.querySelectorAll("[data-alt-en]").forEach(el => {
    el.alt = lang === "ru" ? el.dataset.altRu : el.dataset.altEn;
  });
  document.querySelectorAll(".languages [data-lang]").forEach(el => {
    el.setAttribute("aria-pressed", String(el.dataset.lang === lang));
  });
  if (document.body.classList.contains("case-page")) {
    document.title = document.querySelector("h1").textContent + " — CS.";
  }

  // Update html lang attribute
  document.documentElement.lang = lang;
}

function initI18n() {
  // Bind lang switcher clicks
  document.querySelectorAll(".lang-switcher__item").forEach(item => {
    item.addEventListener("click", e => {
      e.preventDefault();
      const lang = item.getAttribute("data-lang");
      if (lang && lang !== currentLang) {
        setLanguage(lang);
      }
    });
  });

  // Apply saved language
  setLanguage(currentLang === "ru" ? "ru" : "en");
}

document.addEventListener("DOMContentLoaded", initI18n);
