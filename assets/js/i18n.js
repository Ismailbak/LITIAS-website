/* ==========================================================================
   LITIAS — Internationalization (FR default, EN)
   data-i18n="key" sets textContent; add data-i18n-html to allow <em>/<b>/<br>.
   ========================================================================== */

var translations = {

  // ---------- Shared ----------
  "nav.home":         { fr: "Accueil",      en: "Home" },
  "nav.about":        { fr: "Le laboratoire", en: "The laboratory" },
  "nav.teams":        { fr: "Équipe",       en: "People" },
  "nav.publications": { fr: "Publications", en: "Publications" },
  "nav.blog":         { fr: "Actualités",   en: "News" },
  "nav.contact":      { fr: "Contact",      en: "Contact" },
  "common.skip":      { fr: "Aller au contenu", en: "Skip to content" },
  "common.menu":      { fr: "Menu",   en: "Menu" },
  "common.close":     { fr: "Fermer", en: "Close" },
  "common.topbar":    { fr: "FMPC · Université Hassan II de Casablanca · CHU Ibn Rochd", en: "FMPC · Hassan II University of Casablanca · CHU Ibn Rochd" },
  "common.fullname":  { fr: "Laboratoire de l'Innovation Thérapeutique et de l'Intelligence Artificielle en Santé", en: "Laboratory of Therapeutic Innovation and Artificial Intelligence in Health" },
  "common.drag":      { fr: "← glisser pour pivoter →", en: "← drag to rotate →" },
  "common.contact":   { fr: "Écrire au laboratoire", en: "Write to the laboratory" },

  "meta.parent":      { fr: "Rattachement", en: "Attached to" },
  "meta.hospital":    { fr: "Affiliation",  en: "Affiliation" },
  "meta.director":    { fr: "Direction",    en: "Director" },
  "meta.founded":     { fr: "Fondation",    en: "Founded" },
  "meta.location":    { fr: "Localisation", en: "Location" },
  "meta.location.v":  { fr: "Casablanca, Maroc", en: "Casablanca, Morocco" },

  // ---------- Home ----------
  "home.kicker": { fr: "Laboratoire de recherche — Casablanca, depuis 2026", en: "Research laboratory — Casablanca, since 2026" },
  "home.headline": {
    fr: "Innover en santé grâce à l'<em>intelligence artificielle</em> et aux données cliniques.",
    en: "Innovating in healthcare through <em>artificial intelligence</em> and clinical data."
  },
  "home.standfirst": {
    fr: "Rattaché à la Faculté de Médecine et de Pharmacie de Casablanca et affilié au CHU Ibn Rochd, le LITIAS réunit chercheurs, cliniciens et ingénieurs autour des données de santé.",
    en: "Attached to the Faculty of Medicine and Pharmacy of Casablanca and affiliated with CHU Ibn Rochd, LITIAS brings researchers, clinicians and engineers together around health data."
  },
  "home.cta.domains": { fr: "Domaines de recherche", en: "Research areas" },
  "home.cta.news":    { fr: "Journée doctorale 2026", en: "Doctoral Day 2026" },
  "home.fig1": {
    fr: "<b>Fig. 1</b> — Double hélice d'ADN, modèle 3D animé.",
    en: "<b>Fig. 1</b> — DNA double helix, animated 3D model."
  },
  "num.phd":     { fr: "Doctorants", en: "PhD students" },
  "num.teams":   { fr: "Équipes de recherche", en: "Research teams" },
  "num.domains": { fr: "Domaines de recherche", en: "Research areas" },
  "fig.backbone": { fr: "A · squelette sucre-phosphate", en: "A · sugar-phosphate backbone" },
  "fig.pair":     { fr: "B · paire de bases", en: "B · base pair" },
  "fig.axis":     { fr: "C · axe de l'hélice", en: "C · helix axis" },

  "home.s1": { fr: "Mission", en: "Mission" },
  "home.s1.lead": {
    fr: "En combinant expertise médicale et ingénierie des données, le laboratoire vise à améliorer la recherche en santé.",
    en: "By combining medical expertise and data engineering, the laboratory aims to improve health research."
  },
  "home.m1.title": { fr: "IA appliquée à la santé", en: "AI applied to health" },
  "home.m1.text":  { fr: "Développer des solutions d'intelligence artificielle appliquées à la santé.", en: "Develop artificial intelligence solutions applied to healthcare." },
  "home.m2.title": { fr: "Décision médicale", en: "Medical decisions" },
  "home.m2.text":  { fr: "Exploiter les données cliniques pour améliorer la prise de décision médicale.", en: "Use clinical data to improve medical decision-making." },
  "home.m3.title": { fr: "Dossier Patient Informatisé", en: "Electronic Health Records" },
  "home.m3.text":  { fr: "Optimiser les systèmes de Dossier Patient Informatisé (DPI).", en: "Optimise Electronic Health Record (EHR) systems." },
  "home.m4.title": { fr: "Une IA responsable", en: "Responsible AI" },
  "home.m4.text":  { fr: "Promouvoir une IA médicale éthique, sécurisée et responsable.", en: "Promote ethical, secure and responsible medical AI." },
  "vision.text": {
    fr: "Transformer les données cliniques en avancées biomédicales majeures, et faire du laboratoire un acteur clé de l'innovation en santé numérique au Maroc et à l'international.",
    en: "Transform clinical data into major biomedical advances, and make the laboratory a key player in digital health innovation in Morocco and internationally."
  },
  "vision.cite": { fr: "— Vision du laboratoire", en: "— The laboratory's vision" },

  "home.s2": { fr: "Domaines de recherche", en: "Research areas" },
  "d1.title": { fr: "Intelligence artificielle en santé", en: "Artificial intelligence in health" },
  "d1.desc":  { fr: "Apprentissage profond et modèles prédictifs pour le diagnostic et le pronostic.", en: "Deep learning and predictive models for diagnosis and prognosis." },
  "d2.title": { fr: "Analyse des données cliniques", en: "Clinical data analysis" },
  "d2.desc":  { fr: "Extraction de connaissances et analyse statistique avancée des données de santé.", en: "Knowledge extraction and advanced statistical analysis of health data." },
  "d3.title": { fr: "Systèmes de santé numériques", en: "Digital health systems" },
  "d3.desc":  { fr: "Conception et optimisation de plateformes numériques pour les établissements de santé.", en: "Design and optimisation of digital platforms for healthcare institutions." },
  "d4.title": { fr: "Dossier Patient Informatisé", en: "Electronic Health Records" },
  "d4.desc":  { fr: "Interopérabilité, structuration et exploitation des DPI.", en: "Interoperability, structuring and use of EHRs." },
  "d5.title": { fr: "Aide à la décision clinique", en: "Clinical decision support" },
  "d5.desc":  { fr: "Outils d'aide à la décision fondés sur l'IA pour les professionnels de santé.", en: "AI-based decision support tools for healthcare professionals." },

  "home.s3": { fr: "Équipe", en: "People" },
  "home.s3.more": { fr: "L'équipe et les axes de recherche", en: "People and research teams" },

  "home.s4": { fr: "Actualités", en: "News" },
  "home.fig2": {
    fr: "<b>Fig. 2</b> — Signature de conventions lors de la Journée doctorale, EMSI Tanger.",
    en: "<b>Fig. 2</b> — Signing of agreements at the Doctoral Day, EMSI Tangier."
  },

  "home.s5": { fr: "Partenaires", en: "Partners" },
  "p.fmpc":  { fr: "Faculté de rattachement", en: "Parent faculty" },
  "p.chu":   { fr: "Hôpital universitaire", en: "University hospital" },
  "p.uh2c":  { fr: "Université", en: "University" },
  "p.emsi":  { fr: "École d'ingénieurs", en: "Engineering school" },
  "p.lsia":  { fr: "Laboratoire partenaire", en: "Partner laboratory" },

  "home.s6": { fr: "Contact", en: "Contact" },
  "home.s6.text": {
    fr: "Pour une collaboration, un projet de thèse ou un stage de recherche, écrivez au laboratoire.",
    en: "For a collaboration, a PhD project or a research internship, write to the laboratory."
  },

  // ---------- People ----------
  "director.label": { fr: "Directeur du laboratoire", en: "Laboratory director" },
  "director.tag":   { fr: "Nouveau directeur", en: "New director" },
  "director.desc": {
    fr: "Dr. Samy Housbane dirige le LITIAS et l'équipe Intelligence artificielle en santé.",
    en: "Dr. Samy Housbane leads LITIAS and its Artificial Intelligence in Health team."
  },
  "phd.m": { fr: "Doctorant", en: "PhD student" },
  "phd.f": { fr: "Doctorante", en: "PhD student" },

  // ---------- Doctoral Day ----------
  "dd.kicker": { fr: "Événement · en collaboration", en: "Event · in collaboration" },
  "dd.collab": { fr: "En collaboration", en: "In collaboration" },
  "dd.date":   { fr: "17–18 avril 2026", en: "17–18 April 2026" },
  "dd.place":  { fr: "EMSI Tanger", en: "EMSI Tangier" },
  "dd.with":   { fr: "Avec l'ENSA", en: "With ENSA" },
  "dd.title":  { fr: "Journée doctorale, deuxième édition", en: "Doctoral Day, second edition" },
  "dd.dek": {
    fr: "Organisée par l'EMSI Tanger en collaboration avec l'ENSA : exposés des doctorants, session posters et signature de conventions.",
    en: "Organised by EMSI Tangier in collaboration with ENSA: PhD student talks, a poster session and the signing of agreements."
  },
  "dd.read": { fr: "Lire le compte rendu", en: "Read the report" },
  "dd.p1": {
    fr: "Les 17 et 18 avril 2026 s'est tenue la deuxième édition de la Journée doctorale, organisée par l'EMSI Tanger en collaboration avec l'ENSA. Le LITIAS s'est associé à cette rencontre consacrée à la recherche doctorale.",
    en: "On 17 and 18 April 2026, the second edition of the Doctoral Day took place, organised by EMSI Tangier in collaboration with ENSA. LITIAS joined this event dedicated to doctoral research."
  },
  "dd.p2": {
    fr: "Au programme : exposés des doctorants, session posters et signature de conventions cadres de partenariat, autant d'occasions d'échanger entre doctorants, enseignants-chercheurs et partenaires institutionnels.",
    en: "The programme included PhD student talks, a poster session and the signing of framework partnership agreements, all occasions for exchange between PhD students, faculty researchers and institutional partners."
  },
  "dd.h1.t": { fr: "Exposés", en: "Talks" },
  "dd.h1.d": { fr: "Les doctorants présentent leurs travaux en cours.", en: "PhD students present their ongoing work." },
  "dd.h2.t": { fr: "Posters", en: "Posters" },
  "dd.h2.d": { fr: "Discussions directes autour des posters scientifiques.", en: "Direct discussions around scientific posters." },
  "dd.h3.t": { fr: "Conventions", en: "Agreements" },
  "dd.h3.d": { fr: "Signature de conventions cadres de partenariat.", en: "Signing of framework partnership agreements." },
  "dd.f1": { fr: "<b>Fig. 1</b> — Signature de conventions.", en: "<b>Fig. 1</b> — Signing of agreements." },
  "dd.f2": { fr: "<b>Fig. 2</b> — Exposé scientifique.", en: "<b>Fig. 2</b> — Scientific talk." },
  "dd.f3": { fr: "<b>Fig. 3</b> — Session posters.", en: "<b>Fig. 3</b> — Poster session." },
  "dd.f4": { fr: "<b>Fig. 4</b> — Échanges autour d'un poster.", en: "<b>Fig. 4</b> — Discussion around a poster." },
  "dd.f5": { fr: "<b>Fig. 5</b> — Convention cadre de partenariat.", en: "<b>Fig. 5</b> — Framework partnership agreement." },
  "dd.gallery": { fr: "Photographies", en: "Photographs" },

  // ---------- About ----------
  "about.kicker": { fr: "Le laboratoire", en: "The laboratory" },
  "about.title":  { fr: "Un laboratoire entre la clinique et les données.", en: "A laboratory between the clinic and the data." },
  "about.standfirst": {
    fr: "Fondé en 2026 à Casablanca, le LITIAS développe des méthodes d'intelligence artificielle pour l'analyse et l'exploitation des données cliniques.",
    en: "Founded in 2026 in Casablanca, LITIAS develops artificial intelligence methods for the analysis and use of clinical data."
  },
  "about.fig": {
    fr: "<b>Fig. 1</b> — Modèle moléculaire boules-et-bâtonnets (illustration). Faites glisser pour le faire pivoter.",
    en: "<b>Fig. 1</b> — Ball-and-stick molecular model (illustration). Drag to rotate it."
  },
  "about.s1": { fr: "Présentation", en: "Overview" },
  "about.s1.p1": {
    fr: "Le LITIAS est un laboratoire de recherche rattaché à la Faculté de Médecine et de Pharmacie de Casablanca (FMPC) de l'Université Hassan II (UH2C), et affilié au CHU Ibn Rochd. Il développe des solutions avancées fondées sur l'intelligence artificielle pour l'analyse et l'exploitation des données cliniques.",
    en: "LITIAS is a research laboratory attached to the Faculty of Medicine and Pharmacy of Casablanca (FMPC) at Hassan II University (UH2C), and affiliated with CHU Ibn Rochd. It develops advanced AI-based solutions for the analysis and use of clinical data."
  },
  "about.s2": { fr: "Mission et vision", en: "Mission and vision" },
  "about.s2.p1": {
    fr: "En combinant expertise médicale et ingénierie des données, le laboratoire vise à améliorer la recherche en santé, optimiser l'utilisation du Dossier Patient Informatisé (DPI) et promouvoir des approches innovantes, éthiques et sécurisées.",
    en: "By combining medical expertise and data engineering, the laboratory aims to improve health research, optimise the use of Electronic Health Records (EHR) and promote innovative, ethical and secure approaches."
  },
  "about.s3": { fr: "Approche", en: "Approach" },
  "about.s3.lead": {
    fr: "Le laboratoire travaille à l'intersection de trois métiers.",
    en: "The laboratory works where three professions meet."
  },
  "a1.t": { fr: "Chercheurs", en: "Researchers" },
  "a1.d": { fr: "Rigueur scientifique et méthodologie de recherche.", en: "Scientific rigour and research methodology." },
  "a2.t": { fr: "Cliniciens", en: "Clinicians" },
  "a2.d": { fr: "Expertise médicale et connaissance des besoins cliniques.", en: "Medical expertise and knowledge of clinical needs." },
  "a3.t": { fr: "Ingénieurs en données et IA", en: "Data and AI engineers" },
  "a3.d": { fr: "Maîtrise des données et des méthodes d'apprentissage.", en: "Command of data and learning methods." },
  "about.s4": { fr: "Repères", en: "Milestones" },
  "t1.d": { fr: "2026", en: "2026" },
  "t1.t": { fr: "Création du laboratoire à Casablanca, au sein de la FMPC – UH2C, affilié au CHU Ibn Rochd.", en: "The laboratory is founded in Casablanca, within FMPC – UH2C, affiliated with CHU Ibn Rochd." },
  "t2.d": { fr: "Avril 2026", en: "April 2026" },
  "t2.t": { fr: "Le LITIAS s'associe à la deuxième Journée doctorale, organisée par l'EMSI Tanger avec l'ENSA.", en: "LITIAS joins the second Doctoral Day, organised by EMSI Tangier with ENSA." },
  "t3.d": { fr: "Aujourd'hui", en: "Today" },
  "t3.t": { fr: "Dr. Samy Housbane dirige le laboratoire, qui accueille trois doctorants.", en: "Dr. Samy Housbane leads the laboratory, which hosts three PhD students." },

  // ---------- Teams ----------
  "teams.kicker": { fr: "Équipe", en: "People" },
  "teams.title":  { fr: "Les personnes du laboratoire.", en: "The people of the laboratory." },
  "teams.standfirst": {
    fr: "Une direction, trois doctorants et trois équipes de recherche.",
    en: "One director, three PhD students and three research teams."
  },
  "teams.fig": {
    fr: "<b>Fig. 1</b> — Réseau de neurones artificiels : couche d'entrée, couches cachées, couche de sortie (illustration).",
    en: "<b>Fig. 1</b> — Artificial neural network: input layer, hidden layers, output layer (illustration)."
  },
  "teams.s1": { fr: "Direction", en: "Leadership" },
  "teams.s2": { fr: "Doctorants", en: "PhD students" },
  "teams.s3": { fr: "Équipes de recherche", en: "Research teams" },
  "teams.lead": { fr: "Responsable", en: "Lead" },
  "team1.t": { fr: "Intelligence artificielle en santé", en: "Artificial intelligence in health" },
  "team1.d": { fr: "Intelligence artificielle appliquée à la santé.", en: "Artificial intelligence applied to healthcare." },
  "team2.t": { fr: "Innovation thérapeutique", en: "Therapeutic innovation" },
  "team2.d": { fr: "Innovation thérapeutique, drug design et substances actives d'origine naturelle.", en: "Therapeutic innovation, drug design and natural active substances." },
  "team3.t": { fr: "Développement pharmaceutique et analytique", en: "Pharmaceutical and analytical development" },
  "team3.d": { fr: "Développement pharmaceutique et analyse.", en: "Pharmaceutical development and analysis." },
  "teams.s4": { fr: "Nous rejoindre", en: "Join us" },
  "teams.join.t": { fr: "Thèse, stage de recherche, collaboration", en: "PhD, research internship, collaboration" },
  "teams.join.d": { fr: "Le laboratoire étudie les candidatures et propositions de collaboration. Présentez votre projet par email.", en: "The laboratory considers applications and collaboration proposals. Describe your project by email." },

  // ---------- Publications ----------
  "pub.kicker": { fr: "Publications", en: "Publications" },
  "pub.title":  { fr: "Publications", en: "Publications" },
  "pub.standfirst": { fr: "Articles, communications et posters du laboratoire.", en: "Papers, talks and posters from the laboratory." },
  "pub.fig": {
    fr: "<b>Fig. 1</b> — Double hélice d'ADN, modèle 3D interactif.",
    en: "<b>Fig. 1</b> — DNA double helix, interactive 3D model."
  },
  "pub.s1": { fr: "Liste", en: "List" },
  "pub.empty.t": { fr: "Aucune publication référencée pour l'instant", en: "No publications listed yet" },
  "pub.empty.d": { fr: "Les travaux du laboratoire sont en cours. Les références seront ajoutées ici dès leur parution.", en: "The laboratory's work is under way. References will be added here as soon as they are published." },
  "pub.s2": { fr: "Thématiques", en: "Topics" },

  // ---------- Blog ----------
  "blog.kicker": { fr: "Actualités", en: "News" },
  "blog.title":  { fr: "Actualités", en: "News" },
  "blog.standfirst": { fr: "Événements, collaborations et vie du laboratoire.", en: "Events, collaborations and laboratory life." },
  "blog.s1": { fr: "À la une", en: "Featured" },
  "blog.s2": { fr: "À venir", en: "Coming up" },
  "blog.more.t": { fr: "Prochaines actualités", en: "Next updates" },
  "blog.more.d": { fr: "Soutenances, séminaires et publications seront annoncés ici.", en: "Defences, seminars and publications will be announced here." },

  // ---------- Contact ----------
  "contact.kicker": { fr: "Contact", en: "Contact" },
  "contact.title":  { fr: "Contact", en: "Contact" },
  "contact.standfirst": { fr: "Pour toute question, collaboration ou candidature.", en: "For questions, collaborations or applications." },
  "contact.s1": { fr: "Coordonnées", en: "Details" },
  "contact.email": { fr: "Email", en: "Email" },
  "contact.address": { fr: "Adresse", en: "Address" },
  "contact.address.v": {
    fr: "Faculté de Médecine et de Pharmacie\nUniversité Hassan II de Casablanca\nCHU Ibn Rochd, Casablanca, Maroc",
    en: "Faculty of Medicine and Pharmacy\nHassan II University of Casablanca\nCHU Ibn Rochd, Casablanca, Morocco"
  },
  "form.name": { fr: "Nom", en: "Name" },
  "form.email": { fr: "Email", en: "Email" },
  "form.subject": { fr: "Objet", en: "Subject" },
  "form.message": { fr: "Message", en: "Message" },
  "form.submit": { fr: "Préparer l'email", en: "Prepare the email" },
  "form.note": { fr: "Le bouton ouvre votre messagerie avec le message prérempli ; rien n'est envoyé depuis ce site.", en: "The button opens your email app with the message pre-filled; nothing is sent from this site." },
  "contact.s2": { fr: "Plan", en: "Map" },
  "contact.fig": { fr: "<b>Fig. 1</b> — CHU Ibn Rochd, Casablanca.", en: "<b>Fig. 1</b> — CHU Ibn Rochd, Casablanca." },

  // ---------- Placeholders (to replace with real content) ----------
  "ph.photo":   { fr: "Photo à venir", en: "Photo to come" },
  "ph.topic.l": { fr: "Sujet de thèse", en: "Thesis topic" },
  "ph.topic":   { fr: "à préciser", en: "to be confirmed" },
  "ph.link":    { fr: "(lien à venir)", en: "(link to come)" },
  "contact.phone":  { fr: "Téléphone", en: "Phone" },
  "contact.social": { fr: "Réseaux", en: "Social" },

  // ---------- Footer ----------
  "footer.nav": { fr: "Pages", en: "Pages" },
  "footer.contact": { fr: "Contact", en: "Contact" },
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
  document.documentElement.setAttribute('lang', lang);
  document.querySelectorAll('.lang__btn').forEach(function (btn) {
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
  document.querySelectorAll('.lang__btn').forEach(function (btn) {
    btn.addEventListener('click', function () { setLang(btn.getAttribute('data-lang')); });
  });
}
