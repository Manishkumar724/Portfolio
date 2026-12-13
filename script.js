const PROJECT_DETAILS = {
  nexlog: {
    badge: 'GitHub Repository • Python / Flask',
    title: 'NEXLOG — Intelligent File Discovery & Log Analysis',
    subtitle: 'Discover Files. Decode Logs. Detect Patterns.',
    tags: ['Python', 'Flask 3.1', 'Chart.js', 'ReportLab', 'Pytest', 'Render'],
    bullets: [
      'Strictly database-free architecture: processes all uploaded files and logs in-memory via a thread-safe TTL-evicted EphemeralSessionStore.',
      'Multi-format file discovery & search across 12+ formats (TXT, LOG, CSV, JSON, XML, PY, JS, HTML, CSS, MD, PDF, DOCX) with ReDoS-protected regex and SHA-256 duplicate detection.',
      'Multi-format log parser & severity classifier with token-normalized repeated error grouping.',
      'Explainable statistical anomaly detection using Z-score spikes, moving-average bursts, repeated failure thresholds, and severity skew.',
      'Interactive Chart.js analytics dashboard plus RFC-4180 CSV and ReportLab PDF report exports.'
    ],
    githubUrl: 'https://github.com/Manishkumar724/NEXLOG'
  },
  gyaansetu: {
    badge: 'GitHub Repository • SKIT CSE Group 39',
    title: 'GyaanSetu — Remote Classroom for Rural Colleges',
    subtitle: 'Low-Bandwidth 2G/3G Ed-Tech Platform (React 19 + Node/Express 5 + MongoDB)',
    tags: ['React 19', 'Vite 7', 'Tailwind CSS 4', 'Express 5', 'MongoDB', 'ZegoCloud', 'Gemini AI'],
    bullets: [
      'Engineered for low-bandwidth rural college environments with role-based portals for Students, Teachers, and Admins.',
      'Integrated JWT + httpOnly cookies + bcrypt + Firebase OTP authentication alongside ZegoCloud / WebRTC live video classes.',
      'Built assignment creation, submission, and grading workflows, resource portals via Cloudinary, attendance tracking, and real-time notifications.',
      'Added a multilingual Google Gemini AI study assistant chatbot and an admin analytics dashboard.'
    ],
    githubUrl: 'https://github.com/kunalsaukhiya05/SKIT-CSE-2023-2027-39'
  },
  hope: {
    badge: 'November 2026 • Full-Stack AI & NLP',
    title: 'The Hope — AI-Assisted Mental Health Support System',
    subtitle: 'Full-Stack Django (MVT) Web App with Dual-Engine NLP Sentiment & Risk Prediction',
    tags: ['Python', 'Django (MVT)', 'TextBlob & VADER', 'Chart.js', 'PostgreSQL', 'Render'],
    bullets: [
      'Built a full-stack web application using Python and Django (MVT) with secure authentication, CSRF protection, session management, and ORM validation.',
      'Implemented a dual-engine NLP sentiment analysis pipeline (TextBlob & VADER) to classify mood journal entries as Positive, Neutral, or Negative.',
      'Engineered a rule-based risk prediction engine combining daily mood logs, self-assessment scores (Stress, Depression, Sleep), and weekly trends to classify Low/Moderate/High risk.',
      'Created interactive Chart.js mood analytics dashboards and configured PostgreSQL with automated WSGI startup migrations via build.sh on Render.'
    ],
    githubUrl: null
  },
  pizza: {
    badge: 'August 2025 • Data & Business Intelligence',
    title: 'Sales Dashboard for Pizza Shop Performance',
    subtitle: 'End-to-End SQL Server Data Cleaning & Interactive Power BI Reporting',
    tags: ['SQL Server (SSMS)', 'Power BI', 'Data Cleaning', 'KPI Modeling'],
    bullets: [
      'Imported, cleaned, and structured raw CSV sales data in SQL Server Management Studio (SSMS).',
      'Wrote SQL queries to compute revenue, order frequency, and product trends across product categories.',
      'Built an interactive Power BI dashboard with slicers and filters to drill down by region, category, date range, pizza type, and size.',
      'Identified top-selling products; actionable insights supported better inventory planning and reduced stock-outs by 30%.'
    ],
    githubUrl: null
  },
  'retail-pricing': {
    badge: 'Live App & GitHub • Data & Business Analytics',
    title: 'Retail Pricing Intelligence — Product Pricing & Profitability Analysis',
    subtitle: 'Interactive 5-Page Streamlit BI Suite, SQLite Analytics & Rule-Based Price Estimator',
    tags: ['Python', 'Pandas', 'Plotly', 'SQLite', 'Streamlit', 'OpenPyXL', 'Pytest'],
    bullets: [
      'Cleaned and validated 75,000 UK Online Retail transaction records (74,687 valid merchandise rows) into a 3,469-SKU product master using revenue-weighted average selling prices in GBP (£).',
      'Built reproducible category-specific simulated product costs, 3-competitor benchmarks, and discount scenarios with transparent disclaimers.',
      'Designed a 4-table SQLite schema (Products, Product Pricing, Product Sales, Competitor Pricing) with 12 analytical SQL queries.',
      'Engineered a transparent rule-based Price Estimator supporting Conservative (20%), Balanced (30%), and Premium (40%) margin scenarios plus competitor positioning labels.',
      'Deployed a 5-page interactive Streamlit dashboard with global filters, conditional formatting, CSV/Excel exports, and 15/15 passing pytest unit tests.'
    ],
    githubUrl: 'https://github.com/Manishkumar724/Retail-Pricing-Intelligence',
    liveUrl: 'https://retail-pricing-intelligence.streamlit.app/'
  }
};

// Mobile Navigation Drawer
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');

if (mobileMenuBtn && mobileDrawer) {
  mobileMenuBtn.addEventListener('click', () => {
    const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    mobileMenuBtn.setAttribute('aria-expanded', String(!isExpanded));
    mobileDrawer.hidden = isExpanded;
  });

  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.hidden = true;
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// Navbar Active State
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
  });
});

// Project Category Filters
const filterButtons = document.querySelectorAll('.filter-pill');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((btn) => {
      btn.classList.remove('active');
      btn.setAttribute('aria-selected', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-selected', 'true');

    projectCards.forEach((card) => {
      const categories = card.dataset.category || '';
      const matches = filter === 'all' || categories.includes(filter);
      card.classList.toggle('is-hidden', !matches);
    });
  });
});

// Case Study Modal
const modal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalBadge = document.getElementById('modalBadge');
const modalTitle = document.getElementById('modalTitle');
const modalSubtitle = document.getElementById('modalSubtitle');
const modalTags = document.getElementById('modalTags');
const modalBullets = document.getElementById('modalBullets');
const modalActions = document.getElementById('modalActions');

function openProjectModal(key) {
  const data = PROJECT_DETAILS[key];
  if (!data || !modal) return;

  modalBadge.textContent = data.badge;
  modalTitle.textContent = data.title;
  modalSubtitle.textContent = data.subtitle;

  modalTags.innerHTML = data.tags.map((tag) => `<span>${tag}</span>`).join('');
  modalBullets.innerHTML = data.bullets.map((item) => `<li>${item}</li>`).join('');

  modalActions.innerHTML = '';
  if (data.liveUrl) {
    const liveLink = document.createElement('a');
    liveLink.href = data.liveUrl;
    liveLink.target = '_blank';
    liveLink.rel = 'noopener noreferrer';
    liveLink.className = 'btn-pill btn-orange';
    liveLink.textContent = 'Open Live App ↗';
    modalActions.appendChild(liveLink);
  }
  if (data.githubUrl) {
    const ghLink = document.createElement('a');
    ghLink.href = data.githubUrl;
    ghLink.target = '_blank';
    ghLink.rel = 'noopener noreferrer';
    ghLink.className = data.liveUrl ? 'btn-outline-pill' : 'btn-pill btn-orange';
    ghLink.textContent = 'View Repository ↗';
    modalActions.appendChild(ghLink);
  }

  const contactBtn = document.createElement('a');
  contactBtn.href = '#contact';
  contactBtn.className = 'btn-outline-pill';
  contactBtn.textContent = 'Discuss This Project';
  contactBtn.addEventListener('click', closeProjectModal);
  modalActions.appendChild(contactBtn);

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-project]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    openProjectModal(trigger.dataset.project);
  });
});

if (modalClose) {
  modalClose.addEventListener('click', closeProjectModal);
}

if (modal) {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeProjectModal();
    }
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal && !modal.hidden) {
    closeProjectModal();
  }
});

// Contact Forms
const contactForm = document.getElementById('contactForm');
const contactEmail = document.getElementById('contactEmail');
const formFeedback = document.getElementById('formFeedback');

if (contactForm && contactEmail && formFeedback) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = contactEmail.value.trim();
    if (!email) return;
    formFeedback.textContent = `Thanks! Reach Manish directly at rekhamanish10@gmail.com — noted ${email}.`;
    contactEmail.value = '';
  });
}

const footerForm = document.getElementById('footerForm');
const footerEmail = document.getElementById('footerEmail');

if (footerForm && footerEmail) {
  footerForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = footerEmail.value.trim();
    if (!email) return;
    footerEmail.value = '';
    if (formFeedback) {
      formFeedback.textContent = `Subscribed ${email} for Manish's resume & project updates.`;
    }
  });
}

// Print / Save Resume PDF
const printResumeBtn = document.getElementById('printResumeBtn');
if (printResumeBtn) {
  printResumeBtn.addEventListener('click', () => {
    window.print();
  });
}
