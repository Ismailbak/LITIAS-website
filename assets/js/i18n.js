/* ==========================================================================
   LITIAS — Internationalization (FR default, EN)
   Mark elements with data-i18n="key". Use data-i18n-html to allow <br>.
   ========================================================================== */

var translations = {

  // ---------- Navigation & shared ----------
  "nav.home":         { fr: "Accueil",       en: "Home" },
  "nav.about":        { fr: "À propos",      en: "About" },
  "nav.teams":        { fr: "Équipes",       en: "Teams" },
  "nav.publications": { fr: "Publications",  en: "Publications" },
  "nav.blog":         { fr: "Actualités",    en: "News" },
  "nav.contact":      { fr: "Contact",       en: "Contact" },
  "common.scroll":    { fr: "Défiler",       en: "Scroll" },
  "common.skip":      { fr: "Aller au contenu", en: "Skip to content" },
  "common.founded":   { fr: "Fondé en 2026", en: "Founded in 2026" },
  "common.contact":   { fr: "Nous contacter", en: "Contact us" },

  // ---------- Home ----------
  "home.hero.labname": {
    fr: "Laboratoire de l'Innovation Thérapeutique et de l'Intelligence Artificielle en Santé",
    en: "Laboratory of Therapeutic Innovation and Artificial Intelligence in Health"
  },
  "home.hero.slogan": {
    fr: "Innover en santé grâce à l'intelligence artificielle et aux données cliniques.",
    en: "Innovating in healthcare through artificial intelligence and clinical data."
  },
  "home.hero.cta1": { fr: "Découvrir nos recherches", en: "Explore our research" },
  "home.hero.cta2": { fr: "Voir les actualités",      en: "See the news" },

  "home.stats.founded": { fr: "Année de fondation",   en: "Year founded" },
  "home.stats.teams":   { fr: "Équipes de recherche", en: "Research teams" },
  "home.stats.phd":     { fr: "Doctorants",           en: "PhD students" },
  "home.stats.domains": { fr: "Domaines d'expertise", en: "Areas of expertise" },

  "home.mission.eyebrow": { fr: "Mission", en: "Mission" },
  "home.mission.title":   { fr: "Ce qui nous anime", en: "What drives us" },
  "home.mission.lead": {
    fr: "En combinant expertise médicale et ingénierie des données, le LITIAS fait progresser la recherche en santé.",
    en: "By combining medical expertise and data engineering, LITIAS moves health research forward."
  },
  "home.mission.1.title": { fr: "IA appliquée à la santé", en: "AI for healthcare" },
  "home.mission.1.text":  { fr: "Développer des solutions d'intelligence artificielle appliquées à la santé.", en: "Develop artificial intelligence solutions applied to healthcare." },
  "home.mission.2.title": { fr: "Décision médicale", en: "Medical decisions" },
  "home.mission.2.text":  { fr: "Exploiter les données cliniques pour améliorer la prise de décision médicale.", en: "Leverage clinical data to improve medical decision-making." },
  "home.mission.3.title": { fr: "Dossier Patient Informatisé", en: "Electronic Health Records" },
  "home.mission.3.text":  { fr: "Optimiser les systèmes de Dossier Patient Informatisé (DPI).", en: "Optimize Electronic Health Record (EHR) systems." },
  "home.mission.4.title": { fr: "IA éthique", en: "Ethical AI" },
  "home.mission.4.text":  { fr: "Promouvoir une IA médicale éthique, sécurisée et responsable.", en: "Promote ethical, secure and responsible medical AI." },

  "home.expertise.eyebrow": { fr: "Expertise", en: "Expertise" },
  "home.expertise.title":   { fr: "Domaines d'expertise", en: "Areas of expertise" },
  "home.expertise.1.title": { fr: "Intelligence Artificielle en Santé", en: "Artificial Intelligence in Health" },
  "home.expertise.1.desc":  { fr: "Algorithmes d'apprentissage profond et modèles prédictifs pour le diagnostic et le pronostic.", en: "Deep learning algorithms and predictive models for diagnosis and prognosis." },
  "home.expertise.2.title": { fr: "Analyse des Données Cliniques", en: "Clinical Data Analysis" },
  "home.expertise.2.desc":  { fr: "Extraction de connaissances et analyse statistique avancée des données de santé.", en: "Knowledge extraction and advanced statistical analysis of health data." },
  "home.expertise.3.title": { fr: "Systèmes de Santé Numériques", en: "Digital Health Systems" },
  "home.expertise.3.desc":  { fr: "Conception et optimisation de plateformes numériques pour les établissements de santé.", en: "Design and optimization of digital platforms for healthcare institutions." },
  "home.expertise.4.title": { fr: "Dossier Patient Informatisé", en: "Electronic Health Records" },
  "home.expertise.4.desc":  { fr: "Interopérabilité, structuration et exploitation intelligente des DPI.", en: "Interoperability, structuring and intelligent use of EHRs." },
  "home.expertise.5.title": { fr: "Aide à la Décision Clinique", en: "Clinical Decision Support" },
  "home.expertise.5.desc":  { fr: "Outils d'aide à la décision basés sur l'IA pour les professionnels de santé.", en: "AI-based decision support tools for healthcare professionals." },

  "home.vision.eyebrow": { fr: "Vision", en: "Vision" },
  "home.vision.desc": {
    fr: "Transformer les données cliniques en avancées biomédicales majeures, et faire du laboratoire un acteur clé de l'innovation en santé numérique au Maroc et à l'international.",
    en: "Transform clinical data into major biomedical advances, and make the laboratory a key player in digital health innovation in Morocco and internationally."
  },

  "home.approach.eyebrow": { fr: "Approche", en: "Approach" },
  "home.approach.title":   { fr: "Trois expertises, une même orbite", en: "Three kinds of expertise, one orbit" },
  "home.approach.desc": {
    fr: "Le laboratoire réunit chercheurs, cliniciens et ingénieurs IA pour faire progresser la médecine grâce aux technologies numériques.",
    en: "The laboratory brings researchers, clinicians and AI engineers together to advance medicine through digital technologies."
  },
  "home.approach.1.title": { fr: "Chercheurs",    en: "Researchers" },
  "home.approach.1.desc":  { fr: "Excellence académique et rigueur scientifique.", en: "Academic excellence and scientific rigor." },
  "home.approach.2.title": { fr: "Cliniciens",    en: "Clinicians" },
  "home.approach.2.desc":  { fr: "Expertise médicale et compréhension des besoins cliniques.", en: "Medical expertise and understanding of clinical needs." },
  "home.approach.3.title": { fr: "Ingénieurs IA", en: "AI engineers" },
  "home.approach.3.desc":  { fr: "Maîtrise technologique et innovation par les données.", en: "Technological mastery and data-driven innovation." },

  "home.team.eyebrow": { fr: "L'équipe", en: "The team" },
  "home.team.title":   { fr: "Une nouvelle direction, une nouvelle génération de chercheurs", en: "New leadership, a new generation of researchers" },
  "home.team.lead": {
    fr: "Le LITIAS est désormais dirigé par Dr. Samy Housbane, entouré de trois doctorants.",
    en: "LITIAS is now led by Dr. Samy Housbane, together with three PhD students."
  },
  "home.team.cta": { fr: "Rencontrer l'équipe", en: "Meet the team" },

  "home.news.eyebrow": { fr: "Actualités", en: "News" },
  "home.news.title":   { fr: "Retour en images", en: "Highlights" },

  "home.partners.eyebrow": { fr: "Écosystème", en: "Ecosystem" },
  "home.partners.title":   { fr: "Institutions partenaires", en: "Partner institutions" },

  "home.cta.title": { fr: "Construisons ensemble la santé de demain", en: "Let's build tomorrow's healthcare together" },
  "home.cta.desc":  { fr: "Chercheurs, cliniciens, étudiants ou partenaires : découvrez comment collaborer avec le LITIAS.", en: "Researchers, clinicians, students or partners: find out how to work with LITIAS." },

  // ---------- Doctoral Day (shared by home + blog) ----------
  "event.dd.badge":   { fr: "En collaboration", en: "In collaboration" },
  "event.dd.date":    { fr: "17–18 avril 2026 · EMSI Tanger", en: "17–18 April 2026 · EMSI Tangier" },
  "event.dd.title":   { fr: "Journée doctorale — 2e édition", en: "Doctoral Day — 2nd edition" },
  "event.dd.summary": {
    fr: "Organisée par l'EMSI Tanger en collaboration avec l'ENSA : exposés des doctorants, session posters et signature de conventions.",
    en: "Organised by EMSI Tangier in collaboration with ENSA: PhD student talks, a poster session and the signing of partnership agreements."
  },
  "event.dd.cta":     { fr: "Lire l'article et voir les photos", en: "Read the story and see the photos" },
  "event.dd.p1": {
    fr: "Les 17 et 18 avril 2026 s'est tenue la deuxième édition de la Journée doctorale, organisée par l'EMSI Tanger en collaboration avec l'ENSA. Le LITIAS s'est associé à cette rencontre consacrée à la recherche doctorale.",
    en: "On 17 and 18 April 2026, the second edition of the Doctoral Day was held, organised by EMSI Tangier in collaboration with ENSA. LITIAS joined this event dedicated to doctoral research."
  },
  "event.dd.p2": {
    fr: "Au programme : exposés des doctorants, session posters et signature de conventions de partenariat — autant d'occasions d'échanger entre doctorants, enseignants-chercheurs et partenaires institutionnels.",
    en: "On the programme: PhD student talks, a poster session and the signing of partnership agreements — many opportunities for exchange between PhD students, faculty researchers and institutional partners."
  },
  "event.dd.h1.title": { fr: "Exposés des doctorants", en: "PhD student talks" },
  "event.dd.h1.text":  { fr: "Présentation des travaux de recherche en cours.", en: "Presentations of ongoing research." },
  "event.dd.h2.title": { fr: "Session posters", en: "Poster session" },
  "event.dd.h2.text":  { fr: "Échanges directs autour des posters scientifiques.", en: "Direct discussions around scientific posters." },
  "event.dd.h3.title": { fr: "Conventions", en: "Agreements" },
  "event.dd.h3.text":  { fr: "Signature de conventions cadres de partenariat.", en: "Signing of framework partnership agreements." },
  "event.dd.cap1": { fr: "Signature de conventions",                   en: "Signing of agreements" },
  "event.dd.cap2": { fr: "Exposé scientifique",                        en: "Scientific talk" },
  "event.dd.cap3": { fr: "Session posters",                            en: "Poster session" },
  "event.dd.cap4": { fr: "Échanges autour des posters",                en: "Discussion around the posters" },
  "event.dd.cap5": { fr: "Convention cadre de partenariat",            en: "Framework partnership agreement" },

  // ---------- About ----------
  "about.hero.title":    { fr: "À propos du LITIAS", en: "About LITIAS" },
  "about.hero.subtitle": { fr: "Un laboratoire qui fait dialoguer médecine, données et intelligence artificielle.", en: "A laboratory where medicine, data and artificial intelligence meet." },
  "about.history.eyebrow": { fr: "Histoire", en: "History" },
  "about.history.title":   { fr: "Né à Casablanca, au cœur de l'hôpital universitaire", en: "Born in Casablanca, at the heart of the university hospital" },
  "about.history.desc": {
    fr: "Fondé en 2026, le LITIAS est un laboratoire de recherche rattaché à la Faculté de Médecine et de Pharmacie de Casablanca (FMPC) de l'Université Hassan II (UH2C) et affilié au CHU Ibn Rochd. Il développe des solutions avancées fondées sur l'intelligence artificielle pour l'analyse et l'exploitation des données cliniques.",
    en: "Founded in 2026, LITIAS is a research laboratory attached to the Faculty of Medicine and Pharmacy of Casablanca (FMPC) at Hassan II University (UH2C) and affiliated with CHU Ibn Rochd. It develops advanced AI-based solutions for the analysis and use of clinical data."
  },
  "about.location.value": { fr: "Casablanca, Maroc", en: "Casablanca, Morocco" },
  "about.location.label": { fr: "Localisation", en: "Location" },
  "about.mission.title": { fr: "Mission", en: "Mission" },
  "about.mission.desc": {
    fr: "En combinant expertise médicale et ingénierie des données, le laboratoire vise à améliorer la recherche en santé, optimiser l'utilisation du Dossier Patient Informatisé (DPI) et promouvoir des approches innovantes, éthiques et sécurisées.",
    en: "By combining medical expertise and data engineering, the laboratory aims to improve health research, optimise the use of Electronic Health Records (EHR) and promote innovative, ethical and secure approaches."
  },
  "about.vision.title": { fr: "Vision", en: "Vision" },
  "about.timeline.eyebrow": { fr: "Repères", en: "Milestones" },
  "about.timeline.title":   { fr: "Les étapes clés", en: "Key milestones" },
  "about.t1.date":  { fr: "2026", en: "2026" },
  "about.t1.title": { fr: "Création du laboratoire", en: "The laboratory is founded" },
  "about.t1.text":  { fr: "Le LITIAS voit le jour à Casablanca, au sein de la FMPC – UH2C, affilié au CHU Ibn Rochd.", en: "LITIAS is founded in Casablanca, within FMPC – UH2C, affiliated with CHU Ibn Rochd." },
  "about.t2.date":  { fr: "Avril 2026", en: "April 2026" },
  "about.t2.title": { fr: "Journée doctorale", en: "Doctoral Day" },
  "about.t2.text":  { fr: "Le LITIAS s'associe à la 2e édition de la Journée doctorale, organisée par l'EMSI Tanger en collaboration avec l'ENSA.", en: "LITIAS joins the 2nd edition of the Doctoral Day, organised by EMSI Tangier in collaboration with ENSA." },
  "about.t3.date":  { fr: "Aujourd'hui", en: "Today" },
  "about.t3.title": { fr: "Nouvelle direction", en: "New leadership" },
  "about.t3.text":  { fr: "Dr. Samy Housbane dirige le laboratoire, entouré de trois doctorants.", en: "Dr. Samy Housbane leads the laboratory, together with three PhD students." },

  // ---------- Teams ----------
  "teams.hero.title":    { fr: "L'équipe", en: "The team" },
  "teams.hero.subtitle": { fr: "Les chercheurs et doctorants qui font avancer le LITIAS.", en: "The researchers and PhD students moving LITIAS forward." },
  "teams.director.role": { fr: "Directeur du laboratoire", en: "Laboratory Director" },
  "teams.director.tag":  { fr: "Nouveau directeur", en: "New director" },
  "teams.director.desc": {
    fr: "Dr. Samy Housbane dirige le LITIAS et pilote l'équipe Intelligence Artificielle en Santé.",
    en: "Dr. Samy Housbane leads LITIAS and heads the Artificial Intelligence in Health team."
  },
  "teams.phd.eyebrow": { fr: "Doctorants", en: "PhD students" },
  "teams.phd.title":   { fr: "Nos doctorants", en: "Our PhD students" },
  "teams.phd.lead":    { fr: "La nouvelle génération de chercheurs du laboratoire.", en: "The laboratory's new generation of researchers." },
  "teams.phd.m":       { fr: "Doctorant", en: "PhD student" },
  "teams.phd.f":       { fr: "Doctorante", en: "PhD student" },
  "teams.axes.eyebrow": { fr: "Recherche", en: "Research" },
  "teams.axes.title":   { fr: "Équipes de recherche", en: "Research teams" },
  "teams.lead":         { fr: "Responsable", en: "Team lead" },
  "teams.team1.title":  { fr: "Intelligence Artificielle en Santé", en: "Artificial Intelligence in Health" },
  "teams.team1.domain": { fr: "Intelligence artificielle appliquée à la santé", en: "Artificial intelligence applied to healthcare" },
  "teams.team2.title":  { fr: "Innovation Thérapeutique", en: "Therapeutic Innovation" },
  "teams.team2.domain": { fr: "Innovation thérapeutique, drug design et substances actives d'origine naturelle", en: "Therapeutic innovation, drug design and natural active substances" },
  "teams.team3.title":  { fr: "Développement Pharmaceutique et Analytique", en: "Pharmaceutical and Analytical Development" },
  "teams.team3.domain": { fr: "Développement pharmaceutique et analyse", en: "Pharmaceutical development and analysis" },
  "teams.join.title": { fr: "Envie de rejoindre le LITIAS ?", en: "Want to join LITIAS?" },
  "teams.join.desc":  { fr: "Doctorat, stage de recherche ou collaboration : écrivez-nous.", en: "PhD, research internship or collaboration: get in touch." },

  // ---------- Publications ----------
  "pub.hero.title":    { fr: "Publications", en: "Publications" },
  "pub.hero.subtitle": { fr: "Nos contributions scientifiques et travaux de recherche.", en: "Our scientific contributions and research work." },
  "pub.empty.title":   { fr: "Premières publications en préparation", en: "First publications in preparation" },
  "pub.empty.text":    { fr: "Les travaux du laboratoire sont en cours. Les articles, communications et posters seront référencés ici dès leur parution.", en: "The laboratory's work is under way. Papers, talks and posters will be listed here as soon as they are published." },
  "pub.axes.eyebrow":  { fr: "Thématiques", en: "Topics" },
  "pub.axes.title":    { fr: "Ce sur quoi nous travaillons", en: "What we work on" },

  // ---------- Blog / News ----------
  "blog.hero.title":    { fr: "Actualités", en: "News" },
  "blog.hero.subtitle": { fr: "Événements, collaborations et temps forts du LITIAS.", en: "Events, collaborations and highlights from LITIAS." },
  "blog.featured":      { fr: "À la une", en: "Featured" },
  "blog.gallery.title": { fr: "Galerie photos", en: "Photo gallery" },
  "blog.gallery.hint":  { fr: "Cliquez sur une photo pour l'agrandir.", en: "Click a photo to enlarge it." },
  "blog.more.title":    { fr: "D'autres actualités arrivent", en: "More news is on the way" },
  "blog.more.text":     { fr: "Soutenances, ateliers, publications et événements seront publiés ici.", en: "Defences, workshops, publications and events will be posted here." },

  // ---------- Contact ----------
  "contact.hero.title":    { fr: "Contact", en: "Contact" },
  "contact.hero.subtitle": { fr: "Une question, un projet, une collaboration ? Parlons-en.", en: "A question, a project, a collaboration? Let's talk." },
  "contact.info.title":    { fr: "Coordonnées", en: "Contact details" },
  "contact.email.label":   { fr: "Email", en: "Email" },
  "contact.address.label": { fr: "Adresse", en: "Address" },
  "contact.address.value": {
    fr: "Faculté de Médecine et de Pharmacie\nUniversité Hassan II de Casablanca\nCHU Ibn Rochd, Casablanca, Maroc",
    en: "Faculty of Medicine and Pharmacy\nHassan II University of Casablanca\nCHU Ibn Rochd, Casablanca, Morocco"
  },
  "contact.form.title":   { fr: "Écrivez-nous", en: "Write to us" },
  "contact.form.name":    { fr: "Nom complet", en: "Full name" },
  "contact.form.email":   { fr: "Adresse email", en: "Email address" },
  "contact.form.subject": { fr: "Sujet", en: "Subject" },
  "contact.form.message": { fr: "Votre message", en: "Your message" },
  "contact.form.submit":  { fr: "Envoyer le message", en: "Send message" },
  "contact.form.note":    { fr: "Le bouton ouvre votre messagerie avec le message prérempli.", en: "The button opens your email app with the message pre-filled." },
  "contact.map.title":    { fr: "Nous trouver", en: "Find us" },

  // ---------- Footer ----------
  "footer.desc": {
    fr: "Laboratoire de l'Innovation Thérapeutique et de l'Intelligence Artificielle en Santé — FMPC, Université Hassan II de Casablanca.",
    en: "Laboratory of Therapeutic Innovation and Artificial Intelligence in Health — FMPC, Hassan II University of Casablanca."
  },
  "footer.nav":         { fr: "Navigation", en: "Navigation" },
  "footer.contact":     { fr: "Contact", en: "Contact" },
  "footer.rights":      { fr: "Tous droits réservés.", en: "All rights reserved." },
  "footer.affiliation": { fr: "FMPC – Université Hassan II de Casablanca · CHU Ibn Rochd", en: "FMPC – Hassan II University of Casablanca · CHU Ibn Rochd" }
};

// ---------- Engine ----------
var DEFAULT_LANG = 'fr';

function getCurrentLang() {
  try { return localStorage.getItem('litias-lang') || DEFAULT_LANG; } catch (e) { return DEFAULT_LANG; }
}

function applyTranslations(lang) {
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var t = translations[el.getAttribute('data-i18n')];
    if (!t || !t[lang]) return;
    if (el.hasAttribute('data-i18n-html')) el.innerHTML = t[lang].replace(/\n/g, '<br>');
    else el.textContent = t[lang];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
    var t = translations[el.getAttribute('data-i18n-aria')];
    if (t && t[lang]) el.setAttribute('aria-label', t[lang]);
  });
  document.documentElement.setAttribute('lang', lang);
  document.querySelectorAll('.lang-toggle__btn').forEach(function (btn) {
    var on = btn.getAttribute('data-lang') === lang;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-pressed', String(on));
  });
  document.dispatchEvent(new CustomEvent('i18n:applied', { detail: { lang: lang } }));
}

function setLang(lang) {
  try { localStorage.setItem('litias-lang', lang); } catch (e) { /* private mode */ }
  applyTranslations(lang);
}

function initI18n() {
  applyTranslations(getCurrentLang());
  document.querySelectorAll('.lang-toggle__btn').forEach(function (btn) {
    btn.addEventListener('click', function () { setLang(btn.getAttribute('data-lang')); });
  });
}
