// ─── HAMBURGER MENU ───
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ─── SCROLL NAV SHADOW ───
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
});

// ─── FADE-UP ON SCROLL ───
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ─── SMOOTH ANCHOR SCROLL WITH NAV OFFSET ───
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ─── WORKSHOP MODAL ───

// Data for each workshop track card.
// Keys match the data-modal attribute on each .track-card element.
const workshopData = {
  ws1a: {
    track: 'Workshop Session 1 — Track A',
    title: 'Discover Quantum Computing: Your First Step into the World of Qubits',
    description: 'Taking the first step into a new field can feel intimidating, but you don’t have to do it alone. This beginner-friendly workshop is designed to welcome those curious about the future of technology. Together, we’ll explore what quantum computing really is, how it differs from classical computing, and why it matters for tomorrow’s innovations. No prior knowledge is required, just curiosity and a willingness to try something new. This workshop aims to empower you to see that quantum technology is not “out of reach”, it needs people like you:)',
    speakers: [
      { name: 'Lavinia Stiliadou', org: 'University of Stuttgart', linkedin: 'https://www.linkedin.com/in/lavinia-stiliadou-51561636b/' }
    ]
  },
  ws1b: {
    track: 'Workshop Session 1 — Track B',
    title: 'Vom Acker zur Anlage - die Projektentwicklung von Solarparks',
    description: 'Details tba, this workshop will be held in German.',
    speakers: [
      { name: 'Jasmin Saad', org: 'EnBW', linkedin: 'https://www.linkedin.com/in/jasmin-saad-1076361ba/' }
    ]
  },
  ws1c: {
    track: 'Workshop Session 1 — Track C',
    title: 'Staying Relevant in the Age of AI: A Practical Playbook for STEM Careers',
    description: 'AI is changing how we work — but the real shift isn’t about replacing jobs. It’s about transforming workflows, gaining deep cross-domain knowledge, and sharpening skills needed to stay relevant. And we are exactly here to put that into practice. In this interactive session, I\'d like to share more on STEM professionals can navigate the rapidly evolving AI landscape without getting overwhelmed by hype. Drawing from my experience building data products in the logistics and customs domain in Europe, I’ll share practical insights on how AI is actually being used inside organisations today — and where the real opportunities lie.',
    speakers: [
      { name: 'Yilin Chen', org: 'AEB', linkedin: 'https://www.linkedin.com/in/chen-yilin/' }
    ]
  },
  ws1d: {
    track: 'Workshop Session 1 — Track D',
    title: 'Think Like a Scientist. Act Like a Founder. Creating impact as a Female Entrepreneur',
    description: 'Did you know scientific and entrepreneurial thinking often overlap? In this interactive workshop, we’ll explore what (female) entrepreneurship truly means. Hands-on exercises demonstrate how mindset shifts spark action and turn your research or ideas into real-world impact. We’ll reflect on identity loops – and show how to combine an impact-driven mindset with entrepreneurial skills. We also discover opportunities, support programs, and pathways at and outside the University of Stuttgart to grow your impact even further after the workshop.',
    speakers: [
      { name: 'Laura Rothgang', org: 'Traces', linkedin: 'https://www.linkedin.com/in/laura-rothgang-560762110/' }
    ]
  },
  ws2a: {
    track: 'Workshop Session 2 — Track A',
    title: 'Tips for Female Engineers in Male-Dominated Environments',
    description: 'As women in male-dominated industries, we often face unique challenges that require specific strategies. This workshop is a space to share our personal experiences to learn from and inspire one another. Together, we will develop practical tips and tricks to confidently navigate and succeed in technical environments. Join us to turn our shared insights into collective strength!',
    speakers: [
      { name: 'Ann-Kathrin Wimmer', org: 'Bosch', linkedin: 'https://www.linkedin.com/in/ann-kathrin-wimmer/' }
    ]
  },
  ws2b: {
    track: 'Workshop Session 2 — Track B',
    title: 'Shaping Gender-Inclusive STEM: Help Improve a Set of Policy Recommendations for Higher Education',
    description: 'What could make studies in STEM more inclusive for everyone? In this workshop, we invite you to share your views and help improve a set of policy recommendations for higher education. The workshop is part of STREAM IT, an EU-funded project working to promote gender-inclusive education in STEM fields. After a short introduction, we will look at the current draft recommendations and discuss them: What is relevant? What works? What might be missing? You don’t need any prior knowledge to join – we are especially interested in your experiences and ideas as students.',
    speakers: [
      { name: 'Ina Qian', org: 'Steinbeis Europa Zentrum', linkedin: 'https://www.linkedin.com/in/inaqian/' },
      { name: 'Sandrine Doretto', org: 'Steinbeis Europa Zentrum', linkedin: 'https://www.linkedin.com/in/sandrine-doretto-67870519/' }
    ]
  },
  ws2c: {
    track: 'Workshop Session 2 — Track C',
    title: 'Design Thinking — Creative Problem Solving in Practice',
    description: 'Design thinking is one of the most powerful frameworks for solving complex, human-centred problems — and it\'s deeply relevant to any STEM career. In this interactive workshop you\'ll work through the core stages (empathise, define, ideate, prototype, test) on a real challenge, guided by facilitators from the Design Factory. You\'ll leave with a new creative toolkit and a fresh perspective on problem solving.',
    speakers: [
      { name: 'Isabelle Zaubitzer', org: 'Design Factory', linkedin: 'https://www.linkedin.com/in/isabelle-zaubitzer-2b5b21333/' }
    ]
  },
   ws2d: {
    track: 'Workshop Session 2 — Track D',
    title: 'Introduction to AI Safety & Career Planning',
    description: 'In this workshop, Jeanne and Kathi will give you an introduction to the field of their PhD studies: AI Safety. Progress in AI has happened at an incredible speed over the last couple of years, but what are the challenges we will be facing once AI systems reach or surpass human-level intelligence? They will share some of their learning and things they wish they had known already during their studies. Using tools and questions that helped them find their way to working on AI Safety, you will get a chance to reflect on your own career in the second half of the workshop. This workshop is well-suited for everyone who is curious to learn more about one of the most pressing (and exciting) problems of our time. No previous knowledge of AI or Machine Learning is required.',
    speakers: [
      { name: 'Isabelle Katharina Deckenbach', org: 'ELLIS Institute Tübingen', linkedin: 'https://www.linkedin.com/in/katharina-deckenbach/' },
      { name: 'Jeanne Salle', org: 'Max-Planck-Institute for Intelligent Systems', linkedin: 'https://www.linkedin.com/in/jeanne-salle-931786202/' }
    ]
  }
};

// Assign data-modal attributes to each track card in the DOM.
// This avoids touching the HTML directly.
const cardMappings = [
  // Session 1
  { session: 0, track: 0, key: 'ws1a' },
  { session: 0, track: 1, key: 'ws1b' },
  { session: 0, track: 2, key: 'ws1c' },
  { session: 0, track: 3, key: 'ws1d' },
  // Session 2
  { session: 1, track: 0, key: 'ws2a' },
  { session: 1, track: 1, key: 'ws2b' },
  { session: 1, track: 2, key: 'ws2c' },
  { session: 1, track: 3, key: 'ws2d' },
];

const trackGrids = document.querySelectorAll('.track-grid');

cardMappings.forEach(({ session, track, key }) => {
  const grid = trackGrids[session];
  if (!grid) return;
  const card = grid.querySelectorAll('.track-card:not(.track-tba)')[track];
  if (card) card.dataset.modal = key;
});

// Build the modal HTML and inject it into the page.
const modal = document.createElement('div');
modal.className = 'modal-overlay';
modal.setAttribute('role', 'dialog');
modal.setAttribute('aria-modal', 'true');
modal.innerHTML = `
  <div class="modal-box">
    <button class="modal-close" aria-label="Close">
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
      </svg>
    </button>
    <div class="modal-track-label" id="modal-track"></div>
    <div class="modal-title" id="modal-title"></div>
    <p class="modal-desc" id="modal-desc"></p>
    <div class="modal-speakers" id="modal-speakers"></div>
  </div>
`;
document.body.appendChild(modal);

function getInitials(name) {
  return name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
}

function openModal(key) {
  const data = workshopData[key];
  if (!data) return;

  document.getElementById('modal-track').textContent = data.track;
  document.getElementById('modal-title').textContent = data.title;
  document.getElementById('modal-desc').textContent = data.description;

  const speakersEl = document.getElementById('modal-speakers');
  speakersEl.innerHTML = data.speakers.map(s => `
    <div class="modal-speaker-row">
      <div class="modal-speaker-avatar">${getInitials(s.name)}</div>
      <div class="modal-speaker-info">
        <div class="modal-speaker-name">${s.name}</div>
        <div class="modal-speaker-org">${s.org}</div>
      </div>
      <a href="${s.linkedin}" target="_blank" class="modal-speaker-li" title="LinkedIn">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      </a>
    </div>
  `).join('');

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Open on click
document.addEventListener('click', e => {
  const card = e.target.closest('.track-card[data-modal]');
  if (card) { openModal(card.dataset.modal); return; }
  // Don't close if clicking a link inside the modal
  if (e.target.closest('.modal-speaker-li')) return;
  if (modal.classList.contains('active') && !e.target.closest('.modal-box')) closeModal();
});

modal.querySelector('.modal-close').addEventListener('click', closeModal);

// Close on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});
// ─── ROLE MODELS ───
// To add a role model, copy one entry and fill it in.
// era:    'pioneer' (historical) or 'today'
// accent: 'coral', 'blue', 'amber' or 'slate' (avatar + highlight colour)
// photo:  optional, e.g. 'pictures/rolemodels/name.jpg'. Only use photos you have permission to use.
//         Without a photo the initials are shown.
const roleModels = [
  {
    name: 'Nora Kräutle',
    years: '1891–1981',
    era: 'pioneer',
    field: 'Chemistry',
    role: 'First female graduate engineer of TH Stuttgart',
    accent: 'coral',
    bio: 'Nora Kräutle studied chemistry at the Technische Hochschule Stuttgart, today\'s University of Stuttgart, and in 1914 became its very first female graduate engineer. A year later she was the first woman in the German Reich to earn a doctorate with honours at a technical university. She then joined Farbwerke Höchst as one of its first female chemists, until her marriage ended her career there because the company did not employ married couples.',
    fact: 'Since 2014 the University of Stuttgart\'s Prima! prize for outstanding theses by women graduates commemorates her.',
    link: 'https://next.gdch.de/en/discover-chemistry/biographies-of-female-chemists/biography-nora-kraeutle'
  },
  {
    name: 'Margarete von Wrangell',
    years: '1877–1932',
    era: 'pioneer',
    field: 'Agricultural Chemistry',
    role: 'Germany\'s first female full professor',
    accent: 'amber',
    bio: 'In 1923 Margarete von Wrangell was appointed to the chair of plant nutrition at the Agricultural University of Hohenheim in Stuttgart, making her the first woman in Germany to become a full professor. She got there against strong resistance from a male-dominated academic world and built up her own institute for plant nutrition.',
    fact: 'Hohenheim is today the University of Hohenheim, just a few kilometres from Campus Vaihingen.',
    link: 'https://de.wikipedia.org/wiki/Margarete_von_Wrangell'
  },
  {
    name: 'Miriam Schulte',
    years: '',
    era: 'today',
    field: 'Computer Science & Simulation',
    role: 'Professor, Simulation of Large Systems, University of Stuttgart',
    accent: 'blue',
    bio: 'Miriam Schulte has led the Simulation of Large Systems group at the University of Stuttgart since 2013. Her team combines numerical mathematics and computer science to run very large simulations on supercomputers, with applications ranging from fluid–structure interaction to muscle and tumour models and geothermal energy planning.',
    fact: 'She is one of the spokespersons of the Cluster of Excellence SimTech, and her group co-develops the open-source coupling library preCICE. We also interviewed her for our blog article!',
    link: 'https://www.uni-stuttgart.de/en/press/experts/Prof.-Dr.-Miriam-Schulte/'
  },
  {
    name: 'Katharina Hölzle',
    years: '',
    era: 'today',
    field: 'Engineering & Innovation',
    role: 'Professor, Institute of Human Factors and Technology Management (IAT), University of Stuttgart',
    accent: 'amber',
    bio: 'Katharina Hölzle trained as an industrial engineer and worked at Infineon, Capgemini and a US start-up before turning to research on technology and innovation management. Since 2022 she has headed the IAT at the University of Stuttgart and is executive director of Fraunhofer IAO, focusing on the future of work.',
    fact: 'She gave a keynote on AI and the future of work at our #WomenInSTEM Festival 2026.',
    link: 'https://www.uni-stuttgart.de/universitaet/aktuelles/meldungen/Professor-Katharina-Hoelzle-appointed-as-new-IAT-director/'
  },
  {
    name: 'Ulrike Böhm',
    years: '',
    era: 'today',
    field: 'Optics & Photonics',
    role: 'R&D Scientist and Project Manager, Corporate Research & Technology, ZEISS',
    accent: 'blue',
    bio: 'Ulrike Böhm is a physicist who did her PhD at the Max Planck Institute for Biophysical Chemistry, combining two super-resolution microscopy techniques into one. After a postdoc at the NIH and building new microscopy tools at HHMI Janelia Research Campus in the US, she joined ZEISS in Oberkochen in 2022, where she works on optical technologies for imaging, metrology, lithography and quantum technology. She also runs the "Women in Research" blog, which profiles female scientists.',
    fact: 'She was a role model at our first #WomenInSTEM networking event and joined the panel after our "Hidden Figures" movie night.',
    link: 'https://www.linkedin.com/in/ulrikeboehm12/'
  },
  {
    name: 'Karin Schönwetter',
    years: '',
    era: 'today',
    field: 'Information Technology',
    role: 'Vice President & Managing Director, Kyndryl',
    accent: 'amber',
    bio: 'Karin Schönwetter spent more than two decades at IBM, in roles that included Vice President Client Financing Europe and Managing Director for the Allianz Group, and she led IBM\'s Women\'s Leadership Council in the DACH region. Today she is Vice President & Managing Director at Kyndryl. She mentors young women, sits on the Diversity Advisory Board of the University of Stuttgart and speaks often about leadership and career development.',
    fact: 'She was a role model at our first #WomenInSTEM networking event and gave a keynote on owning your unique career path at our #WomenInSTEM Festival 2026.',
    link: 'https://www.linkedin.com/in/karin-schoenwetter/'
  },
  {
    name: 'Marika Lulay',
    years: '',
    era: 'today',
    field: 'Information Technology',
    role: 'Former CEO, GFT Technologies SE',
    accent: 'coral',
    bio: 'Marika Lulay co-founded a CAD software company for the building industry straight after graduating, where she led the R&D team, and later held management roles at Software AG and Cambridge Technology Partners. She joined the board of the Stuttgart IT company GFT Technologies in 2002 and was its CEO from 2017 to 2024, building it into a global company with more than 10,000 employees. She has repeatedly been named one of the top 100 women in German business.',
    fact: 'She joined the panel on leadership and diversity at our #WomenInSTEM Festival 2026.',
    link: 'https://www.linkedin.com/in/marika-lulay/'
  },
  {
    name: 'Sabine Fischer',
    years: '',
    era: 'today',
    field: 'Technology & Leadership',
    role: 'Board Director and Supervisory Board Chair; Co-Chair of bwcon',
    accent: 'blue',
    bio: 'Sabine Fischer studied at Stuttgart Media University and is a former member of an executive board who now works as an international board director and supervisory board chair. Since 2023 she has co-chaired the board of bwcon, the technology network of Baden-Württemberg, and serves on the regional board of FidAR, which works for equal representation of women on supervisory boards.',
    fact: 'She joined the panel on leadership and diversity at our #WomenInSTEM Festival 2026.',
    link: 'https://www.linkedin.com/in/safifischer/'
  },
  {
    name: 'Lavinia Stiliadou',
    years: '',
    era: 'today',
    field: 'Quantum Computing',
    role: 'Research Associate, Institute of Architecture of Application Systems (IAAS), University of Stuttgart',
    accent: 'amber',
    bio: 'Lavinia Stiliadou is a computer scientist at the University of Stuttgart\'s Institute of Architecture of Application Systems. Her research focuses on quantum software, including low-code tools for modelling quantum algorithms and running them in hybrid cloud environments, and quantum machine learning.',
    fact: 'She gave an introductory workshop on quantum computing at our #WomenInSTEM Festival 2026.',
    link: 'https://www.iaas.uni-stuttgart.de/institut/team/Stiliadou-00001/'
  },
  {
    name: 'Yilin Chen',
    years: '',
    era: 'today',
    field: 'Artificial Intelligence',
    role: 'Product Manager (AI/ML), AEB',
    accent: 'blue',
    bio: 'Yilin Chen studied at the National University of Singapore and worked in Singapore, India and Paris before moving to Stuttgart. She started her career as a data engineer and is now a product manager for AI and machine learning at AEB, a Stuttgart software company specialising in customs and global trade.',
    fact: 'She gave a workshop on AI and STEM careers at our #WomenInSTEM Festival 2026.',
    link: 'https://www.linkedin.com/in/chen-yilin/'
  },
  {
    name: 'Laura Rothgang',
    years: '',
    era: 'today',
    field: 'Entrepreneurship',
    role: 'Head of Female Entrepreneurship and Start-up Coach, TRACES Transfer Center, University of Stuttgart',
    accent: 'coral',
    bio: 'Laura Rothgang founded her first start-up while studying media management at Stuttgart Media University. She later co-founded The Hempany, a food-tech company making hemp-based products. Today she coaches founders at the University of Stuttgart, including through the EXIST Women programme, and supports women in turning their ideas into companies.',
    fact: 'She gave a workshop on female entrepreneurship at our #WomenInSTEM Festival 2026.',
    link: 'https://www.linkedin.com/in/laura-rothgang-560762110/'
  },
  {
    name: 'Ann-Kathrin Wimmer',
    years: '',
    era: 'today',
    field: 'Engineering & Sustainability',
    role: 'Research Engineer, Corporate Research, Bosch',
    accent: 'amber',
    bio: 'Ann-Kathrin Wimmer is an industrial engineer who did her doctorate at the Fraunhofer Institute for Chemical Technology (ICT), developing a method for designing aircraft components, such as passenger seats, with recycling in mind. She works as a research engineer in corporate research at Bosch and, since 2017, has taught Sustainable Product Design at Pforzheim University.',
    fact: 'She gave a workshop with tips for female engineers in male-dominated environments at our #WomenInSTEM Festival 2026.',
    link: 'https://www.linkedin.com/in/ann-kathrin-wimmer/'
  },
  {
    name: 'Merve Heyne',
    years: '',
    era: 'today',
    field: 'Information Technology',
    role: 'IBM Germany Research & Development',
    accent: 'coral',
    bio: 'Merve Heyne studied at Ulm University and works at IBM Germany Research & Development in Böblingen, where she has handled special projects for the managing director. She describes herself as an enthusiastic problem solver and people person.',
    fact: 'She was a role model at our first #WomenInSTEM networking event.',
    link: 'https://www.linkedin.com/in/merve-heyne-63920619a/'
  },
  {
    name: 'Katharina Deckenbach',
    years: '',
    era: 'today',
    field: 'Artificial Intelligence',
    role: 'PhD Student, ELLIS Institute Tübingen',
    accent: 'coral',
    bio: 'Katharina Deckenbach studied cognitive science at the University of Tübingen and machine learning at KTH in Stockholm. She is now a PhD student in AI safety at the ELLIS Institute Tübingen, researching situational awareness and reward seeking in AI models, and she leads the AI Safety Tübingen student initiative.',
    fact: 'She gave a workshop on AI safety at our #WomenInSTEM Festival 2026.',
    link: 'https://www.linkedin.com/in/katharina-deckenbach/'
  },
  {
    name: 'Sabine Klinkner',
    years: '',
    era: 'today',
    field: 'Aerospace Engineering',
    role: 'Professor of Satellite Technology and Deputy Director, Institute of Space Systems (IRS), University of Stuttgart',
    accent: 'blue',
    bio: 'Sabine Klinkner studied aerospace engineering at the University of Stuttgart and wrote her PhD on payloads for the Nanokhod micro-rover. She led robotic systems development in industry before returning in 2015 to hold the Chair of Satellite Technology. She and her students design, build and operate small satellites.',
    fact: 'She joined the panel after our "Hidden Figures" movie night.',
    link: 'https://www.irs.uni-stuttgart.de/en/institute/team/Klinkner-00001/'
  },
  {
    name: 'Grazia Lamanna',
    years: '',
    era: 'today',
    field: 'Aerospace Engineering',
    role: 'Academic Director, Institute of Aerospace Thermodynamics (ITLR), University of Stuttgart',
    accent: 'amber',
    bio: 'Grazia Lamanna researches fluid mechanics for rocket and propulsion technology at the University of Stuttgart, with a focus on droplet dynamics, sprays and fuel injection, the subject of her habilitation. Since 2021 she has also been the university\'s Gender Equality Officer, working to remove career barriers for women in science.',
    fact: 'She joined the panel after our "Hidden Figures" movie night.',
    link: 'https://www.itlr.uni-stuttgart.de/en/team/Lamanna'
  },
  {
    name: 'Zamira Daw',
    years: '',
    era: 'today',
    field: 'Aerospace Engineering',
    role: 'Professor and Executive Director, Institute of Aircraft Systems (ILS), University of Stuttgart',
    accent: 'blue',
    bio: 'Zamira Daw spent eight years at United Technologies (later Raytheon Technologies) Research Center in Berkeley, California, most recently leading the AI Systems Engineering team. Since 2023 she has been Professor of Aircraft Systems at the University of Stuttgart, where she develops certification methods that make it possible to use AI safely in aircraft.',
    fact: 'She joined the panel after our "Hidden Figures" movie night.',
    link: 'https://www.ils.uni-stuttgart.de/en/team/Daw/'
  },
  {
    name: 'Fabia Bayer',
    years: '',
    era: 'today',
    field: 'Nonlinear Dynamics & Cybernetics',
    role: 'Algorithm Developer, Rolls-Royce Power Systems',
    accent: 'blue',
    bio: 'Fabia Bayer is an Algorithm Developer for Vibrations and Model Predictive Control at Rolls-Royce Power Systems. She earned her PhD in Nonlinear Dynamics with distinction at the University of Stuttgart, where her work stood out for its research excellence. Today she brings advanced control and dynamics methods into real-world engineering.',
    fact: 'She shared insights on career paths in academia with students at our #WomenInSTEM Festival 2026.',
    link: 'https://www.linkedin.com/in/fabia-bayer/'
  }
];

(function initRoleModels() {
  const spotlight = document.getElementById('rm-spotlight');
  const gallery   = document.getElementById('rm-gallery');
  const shuffle   = document.getElementById('rm-shuffle');
  const counter   = document.getElementById('rm-counter');
  if (!spotlight || !gallery || !roleModels.length) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = -1;
  let seen = new Set();

  const esc = str => String(str).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
  const initials = name => name.split(' ').filter(Boolean).map(n => n[0]).filter((_, i, a) => i === 0 || i === a.length - 1).join('').toUpperCase();
  const avatar = (rm, cls) => rm.photo
    ? `<div class="${cls} rm-accent-${rm.accent}"><img src="${esc(rm.photo)}" alt="${esc(rm.name)}"></div>`
    : `<div class="${cls} rm-accent-${rm.accent}" aria-hidden="true">${initials(rm.name)}</div>`;
  const eraLabel = rm => rm.era === 'pioneer' ? 'Pioneer' : 'Today';

  // Gallery
  gallery.innerHTML = roleModels.map((rm, i) => `
    <button type="button" class="rm-thumb" data-index="${i}" aria-pressed="false">
      ${avatar(rm, 'rm-thumb__avatar')}
      <span class="rm-thumb__text">
        <span class="rm-thumb__name">${esc(rm.name)}</span>
        <span class="rm-thumb__field">${esc(rm.field)}</span>
      </span>
    </button>`).join('');

  function render(i) {
    const rm = roleModels[i];
    current = i;
    seen.add(i);

    spotlight.innerHTML = `
      <article class="rm-card rm-accent-${rm.accent}">
        ${avatar(rm, 'rm-card__avatar')}
        <div class="rm-card__body">
          <div class="rm-card__badges">
            <span class="rm-badge rm-badge--${rm.era}">${eraLabel(rm)}${rm.years ? ' · ' + esc(rm.years) : ''}</span>
            <span class="rm-badge rm-badge--field">${esc(rm.field)}</span>
          </div>
          <h3 class="rm-card__name">${esc(rm.name)}</h3>
          <div class="rm-card__role">${esc(rm.role)}</div>
          <p class="rm-card__bio">${esc(rm.bio)}</p>
          ${rm.fact ? `<div class="rm-card__fact"><strong>Did you know?</strong> ${esc(rm.fact)}</div>` : ''}
          ${rm.link ? `<a class="rm-card__link" href="${esc(rm.link)}" target="_blank" rel="noopener">Learn more →</a>` : ''}
        </div>
      </article>`;

    gallery.querySelectorAll('.rm-thumb').forEach(t => {
      const active = Number(t.dataset.index) === i;
      t.classList.toggle('active', active);
      t.setAttribute('aria-pressed', active);
    });
    counter.textContent = `${seen.size} of ${roleModels.length} discovered`;
  }

  // Random pick: prefers someone not seen yet, never repeats the current one
  function pickRandom() {
    let pool = roleModels.map((_, i) => i).filter(i => !seen.has(i));
    if (!pool.length) { seen = new Set(); pool = roleModels.map((_, i) => i); }
    if (pool.length > 1) pool = pool.filter(i => i !== current);
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function shuffleTo(target) {
    if (reduceMotion) { render(target); return; }
    shuffle.disabled = true;
    spotlight.classList.add('rm-rolling');
    const thumbs = gallery.querySelectorAll('.rm-thumb');
    let step = 0;
    const steps = 8;
    const tick = () => {
      thumbs.forEach(t => t.classList.remove('rolling'));
      if (step < steps) {
        thumbs[Math.floor(Math.random() * thumbs.length)].classList.add('rolling');
        step++;
        setTimeout(tick, 60 + step * 12);
      } else {
        spotlight.classList.remove('rm-rolling');
        render(target);
        shuffle.disabled = false;
      }
    };
    tick();
  }

  shuffle.addEventListener('click', () => shuffleTo(pickRandom()));
  gallery.addEventListener('click', e => {
    const t = e.target.closest('.rm-thumb');
    if (!t) return;
    render(Number(t.dataset.index));
    if (window.innerWidth < 900) {
      const top = spotlight.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  });

  render(Math.floor(Math.random() * roleModels.length));
})();