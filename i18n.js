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
    "project.4.title": "Law Firm",
    "project.4.tag1": "Corporate website",
    "project.4.tag2": "Development",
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
    "case.cniime.title": "A website and visual identity for a forestry engineering institute",
    "case.cniime.tag.site": "cniime.ru \u2197",
    "case.cniime.tag.multipage": "Multi-page website",
    "case.cniime.tag.identity": "Visual Identity",
    "case.cniime.problem.label": "Institute archive",
    "case.cniime.problem.text": "Information about CNIIME’s history, engineering projects and industry awards was scattered. Prospective partners had to piece together which machines the institute had developed.",
    "case.cniime.task.label": "Site brief",
    "case.cniime.task.text": "Bring the archive together on a site where partners and investors can explore the institute’s history and see its machines at work.",
    "case.cniime.solution.label": "Machines at work",
    "case.cniime.solution.text": "We designed the institute’s visual identity and brought its history, engineering projects and industry awards together on one site. Photographs show the machinery on the factory floor and out in the forest.",
    "case.cniime.sidebar": "Design Portfolio",
    "case.cniime.tag.identity2": "Visual Identity",
    "case.cniime.tag.multipage2": "Multi-page website",
    "case.cniime.tag.multipage3": "Multi-page website",
    "case.cniime.tag.multipage4": "Multi-page website",

    // Case Loyalty Guide
    "case.loyalty.back": "← Back to portfolio",
    "case.loyalty.title": "How to earn and spend points at Slavyanskiy",
    "case.loyalty.tag.program": "Loyalty Program",
    "case.loyalty.tag.print": "Print Design",
    "case.loyalty.tag.digital": "Digital Guide",
    "case.loyalty.tag.communication": "Content and communication",
    "case.loyalty.problem.label": "Launch",
    "case.loyalty.problem.text": "Slavyanskiy had opened an online grocery store and was about to launch a loyalty programme. Shoppers needed to know which purchases earned points and how to spend them.",
    "case.loyalty.task.label": "Two formats",
    "case.loyalty.task.text": "Explain the same rules in two settings. In the shop, customers have a printed leaflet. Online, they need to find the answer on screen.",
    "case.loyalty.solution.label": "Step by step",
    "case.loyalty.solution.text": "We redesigned both sides of the leaflet, broke the rules down into short steps and illustrated them with icons. We adapted the instructions for a page in the online store.",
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
    "case.analytics.title": "A web app for football coaches and scouts",
    "case.analytics.tag.ui": "UI/UX design",
    "case.analytics.tag.system": "Design system",
    "case.analytics.tag.dev": "Web development",
    "case.analytics.problem.label": "Before the match",
    "case.analytics.problem.text": "A coach needs to compare two players before a match. A scout wants to see how one player performed across several games. We had to design an interface for both tasks from scratch.",
    "case.analytics.task.label": "Connecting the data",
    "case.analytics.task.text": "Connect team, match and player statistics so a coach can trace a player’s performance back to individual games.",
    "case.analytics.solution.label": "500+ designs",
    "case.analytics.solution.text": "We prototyped team, match and player views and collected recurring elements in a design system. We produced over 500 screen designs for different tasks and built both the interface and the backend.",
    "case.analytics.showcase.ui": "User interface and visual element examples",
    "case.analytics.showcase.screens": "Team, match, and player analytics screens",
    "case.analytics.showcase.flows": "User scenario examples",

    // Case SportTech Startup
    "case.sporttech.back": "← Back to portfolio",
    "case.sporttech.title": "A company identity, a brand for Bayes Coach and a website",
    "case.sporttech.tag.site": "bayes-technology.ru",
    "case.sporttech.tag.website": "Multi-page website",
    "case.sporttech.tag.identity": "Identity",
    "case.sporttech.problem.label": "Early meetings",
    "case.sporttech.problem.text": "Bayes Technology was preparing to introduce its product to football clubs and investors. The team had no visual identity or presentation materials for those meetings.",
    "case.sporttech.task.label": "Two brands",
    "case.sporttech.task.text": "Make the relationship clear on the website and in presentations. Bayes Technology is the company and Bayes Coach is its product for coaches.",
    "case.sporttech.solution.label": "Website and slides",
    "case.sporttech.solution.text": "We designed the Bayes Technology identity and a distinct brand for Bayes Coach. We prepared presentations for partners and investors and built a multi-page website for the company.",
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
    "footer.col2.link3": "Telegram: @olenev_dl",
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
    "project.4.title": "Юридическая компания",
    "project.4.tag1": "Корпоративный сайт",
    "project.4.tag2": "Разработка",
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
    "case.cniime.title": "Сайт и фирменный стиль института, который разрабатывает технику для лесной промышленности",
    "case.cniime.tag.site": "cniime.ru ↗",
    "case.cniime.tag.multipage": "Многостраничный сайт",
    "case.cniime.tag.identity": "Айдентика",
    "case.cniime.problem.label": "Архив института",
    "case.cniime.problem.text": "Материалы об истории ЦНИИМЭ, разработках инженеров и отраслевых наградах были разрознены. По ним партнёрам было трудно понять, какую технику создали в институте.",
    "case.cniime.task.label": "Задача сайта",
    "case.cniime.task.text": "Собрать материалы на сайте, где партнёры и инвесторы смогут изучить историю института и увидеть машины в работе.",
    "case.cniime.solution.label": "Техника в работе",
    "case.cniime.solution.text": "Мы разработали фирменный стиль и собрали на сайте историю института, описания разработок и отраслевые награды. На фотографиях видно, как выглядит техника в цехе и на лесной делянке.",
    "case.cniime.sidebar": "Дизайн Портфолио",
    "case.cniime.tag.identity2": "Визуальная айдентика",
    "case.cniime.tag.multipage2": "Многостраничный сайт",
    "case.cniime.tag.multipage3": "Многостраничный сайт",
    "case.cniime.tag.multipage4": "Многостраничный сайт",

    // Case Loyalty Guide
    "case.loyalty.back": "← Назад к портфолио",
    "case.loyalty.title": "Как копить и тратить бонусы в сети «Славянский»",
    "case.loyalty.tag.program": "Программа лояльности",
    "case.loyalty.tag.print": "Печатный дизайн",
    "case.loyalty.tag.digital": "Цифровой гайд",
    "case.loyalty.tag.communication": "Контент и коммуникация",
    "case.loyalty.problem.label": "Запуск программы",
    "case.loyalty.problem.text": "Сеть «Славянский» открыла интернет-магазин и готовила программу лояльности. К запуску нужно было объяснить покупателям, за что начисляют бонусы и как ими оплатить покупку.",
    "case.loyalty.task.label": "Два формата",
    "case.loyalty.task.text": "Подготовить одну инструкцию для двух ситуаций. В магазине покупатель читает листовку, а при заказе онлайн ищет те же правила на экране.",
    "case.loyalty.solution.label": "Шаг за шагом",
    "case.loyalty.solution.text": "Мы переработали обе стороны листовки. Разбили правила на короткие шаги и добавили пиктограммы. Для интернет-магазина подготовили страницу с теми же инструкциями.",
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
    "case.analytics.title": "Веб-приложение для тренеров и скаутов футбольных клубов",
    "case.analytics.tag.ui": "UI/UX дизайн",
    "case.analytics.tag.system": "Дизайн-система",
    "case.analytics.tag.dev": "Веб-разработка",
    "case.analytics.problem.label": "Перед матчем",
    "case.analytics.problem.text": "Перед матчем тренеру нужно сравнить двух игроков. Скауту важно понять, как футболист играл в разных матчах. Для этих задач предстояло спроектировать интерфейс с нуля.",
    "case.analytics.task.label": "Связь данных",
    "case.analytics.task.text": "Связать статистику команды, матча и игрока, чтобы тренер мог сравнить показатели футболиста в разных играх.",
    "case.analytics.solution.label": "500+ макетов",
    "case.analytics.solution.text": "Мы нарисовали прототипы экранов команды, матча и игрока. Повторяющиеся элементы вынесли в дизайн-систему. Для разных сценариев подготовили более 500 макетов, затем разработали интерфейс и серверную часть приложения.",
    "case.analytics.showcase.ui": "Примеры пользовательского интерфейса и визуальных элементов",
    "case.analytics.showcase.screens": "Экраны командной, матчевой и игровой аналитики",
    "case.analytics.showcase.flows": "Примеры пользовательских сценариев",

    // Case SportTech Startup
    "case.sporttech.back": "← Назад к портфолио",
    "case.sporttech.title": "Фирменный стиль компании, бренд Bayes Coach и сайт",
    "case.sporttech.tag.site": "bayes-technology.ru",
    "case.sporttech.tag.website": "Многостраничный сайт",
    "case.sporttech.tag.identity": "Айдентика",
    "case.sporttech.problem.label": "Первые встречи",
    "case.sporttech.problem.text": "Команда Bayes Technology готовилась представить свой продукт футбольным клубам и инвесторам. У компании ещё не было фирменного стиля и материалов для этих встреч.",
    "case.sporttech.task.label": "Два бренда",
    "case.sporttech.task.text": "Показать, что Bayes Technology — разработчик, а Bayes Coach — его продукт для тренеров. У каждого названия должна быть своя роль на сайте и в презентациях.",
    "case.sporttech.solution.label": "Сайт и презентации",
    "case.sporttech.solution.text": "Мы разработали фирменный стиль Bayes Technology и отдельный стиль для Bayes Coach. Оформили презентации для партнёров и инвесторов, спроектировали и собрали многостраничный сайт компании.",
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
    "footer.col2.link3": "Telegram: @olenev_dl",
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

let currentLang = "en";
try { currentLang = localStorage.getItem("cs-lang") || "en"; } catch {}

function setLanguage(lang) {
  currentLang = lang;
  try { localStorage.setItem("cs-lang", lang); } catch {}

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
