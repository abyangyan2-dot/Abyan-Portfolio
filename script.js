const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
}
document.getElementById('year').textContent = new Date().getFullYear();

const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, obs) => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); obs.unobserve(entry.target); }
  }), { threshold: 0.12 });
  revealEls.forEach(el => observer.observe(el));
} else revealEls.forEach(el => el.classList.add('visible'));

// ==========================================================
// DATA PROYEK: ATUR FOTO, CAPTION, & TEKS UNTUK KETIGA PROYEK
// ==========================================================
const projects = {
  razer: {
    kicker: 'PROJECT CASE STUDY / 01',
    title: 'Production Operations & Analysis (Razer Mouse)',
    description: 'A group academic project focused on demand forecasting and integrated production and material planning for Razer wireless mouse products.',
    sections: [
      {
        img: 'MAD MSE MAPE.png',
        caption: 'comparison of forecasting methods based on MAD, MSE, MAPE, and ranking.', // <-- Caption Section 1
        title: '1. Problem Context & Approach',
        text: 'This project analyzed Razer Basilisk and DeathAdder wireless mouse products using historical sales data from 2023–2025. The objective was to develop an integrated production planning approach by evaluating five forecasting methods: Moving Average, Holt’s Method, Winter’s Method, and Time Series Decomposition (TSD). Forecast accuracy was assessed using Mean Absolute Deviation (MAD), Mean Squared Error (MSE), and Mean Absolute Percentage Error (MAPE), with Winter’s Method identified as the preferred forecasting method to support subsequent production planning activities.'
      },
      {
        img: 'Porel recap.png',
        caption: 'Material Requirements Planning — Planned Order Release Summary', // <-- Caption Section 2
        title: '2. Engineering Process & Methodology',
        text: 'The selected forecasting method was used to support integrated production planning, including aggregate planning, Master Production Scheduling (MPS), Material Requirements Planning (MRP), and lot sizing. The MRP process translated production requirements into component-level material plans by considering product structure, inventory levels, and lead times. Planned order releases were then summarized to support material availability and coordinate production activities across the planning horizon.'
      },
      {
        img: 'AP comp.png',
        caption: 'Aggregate Planning — Cost Comparison', // <-- Caption Section 3
        title: '3. Results & Key Takeaways',
        text: 'Comparison of four aggregate planning strategies based on total cost and ranking. Overtime + Subcontract achieved the lowest total cost of Rp141.84 billion, ranking first among the evaluated strategies.'
      }
    ]
  },
  shovel: {
    kicker: 'PROJECT CASE STUDY / 02',
    title: 'Ergonomic Adjustable Shovel Design',
    description: 'A group academic project exploring an adjustable shovel concept using anthropometric data to accommodate different user dimensions.',
    sections: [
      {
        img: 'two hand.png',
        caption: 'Work Method Analysis — Two-Hand Process Chart', // <-- Caption Section 1
        title: '1. Problem Context & Approach',
        text: 'The project focused on evaluating shovel use through anthropometric analysis and work-method study. The analysis examined body dimensions, hand movements, working posture, and task duration to identify opportunities for improving ergonomic suitability and work efficiency. These findings supported the development of an adjustable shovel concept designed to better accommodate user dimensions and reduce potential ergonomic risks.'
      },
      {
        img: '2d shovel.png',
        caption: 'Adjustable Shovel — 2D Technical Drawing', // <-- Caption Section 2
        title: '2. Engineering Process & Methodology',
        text: 'The design process incorporated anthropometric considerations to define the proposed shovel dimensions and handle configuration. The concept was developed through 2D technical drawings and a 3D isometric model, supported by work-measurement methods including MTM and motion study. Job Hazard Analysis (JHA) and Fault Tree Analysis (FTA) were also applied to examine potential workplace hazards and factors that could contribute to lower-back discomfort during shovel use.'
      },
      {
        img: 'tree.png',
        caption: 'Ergonomic Risk Assessment — Fault Tree Analysis', // <-- Caption Section 3
        title: '3. Results & Key Takeaways',
        text: 'The proposed adjustable shovel design incorporated anthropometric considerations, with an overall height of 1,181.12 mm and a grip width of 240 mm. Work-measurement analysis resulted in a standard time of 6.47, while Job Hazard Analysis (JHA) and Fault Tree Analysis (FTA) identified potential contributors to lower-back discomfort, including working posture, work duration, and shovel dimensions.'
      }
    ]
  },
  hanger: {
    kicker: 'PROJECT CASE STUDY / 03',
    title: 'Multifunction Hanger Product Development',
    description: 'A group academic product-development project. Four concepts were evaluated using Additive Weighting, with the Multifunction Hanger selected.',
    sections: [
      {
        img: 'add w.png',
        caption: 'Product Concept Selection — Additive Weighting', // <-- Caption Section 1
        title: '1. Problem Context & Approach',
        text: 'The project evaluated four innovative product concepts using eight criteria reflecting customer needs, including design, creativity, innovation, multifunctionality, affordability, simplicity, and sustainability. The Multifunction Hanger achieved the highest total score of 4.78, outperforming the solar-powered portable lamp, eco-friendly tumbler, and biodegradable cassava-starch bag. This result established the hanger as the selected concept for further product development.'
      },
      {
        img: 'hanger iso.png',
        caption: 'Multifunction Hanger — Isometric Design', // <-- Caption Section 2
        title: '2. Engineering Process & Methodology',
        text: 'The isometric design illustrates the proposed Multifunction Hanger and its main functional components. These include adjustable hanger arms with a click-lock mechanism and an integrated aromatherapy pod controlled by an ON/OFF button. The design combines clothing storage with an additional fragrance function while considering usability, functionality, and product aesthetics.'
      },
      {
        img: 'cost.png',
        caption: 'Cost Feasibility Analysis — Multifunction Hanger', // <-- Caption Section 3
        title: '3. Results & Key Takeaways',
        text: 'The cost feasibility analysis estimated a production cost of Rp65,000 per unit and target selling price of Rp110,000 per unit. These estimates were used to evaluate the products potential commercial viability and support further development decisions.'
      }
    ]
  }
};

const dialog = document.getElementById('project-details');
document.querySelectorAll('[data-project]').forEach(link => link.addEventListener('click', e => {
  e.preventDefault();
  const data = projects[link.dataset.project];
  if (!data || !dialog) return;

  // Masukkan teks utama modal
  document.getElementById('dialog-kicker').textContent = data.kicker;
  document.getElementById('dialog-title').textContent = data.title;
  document.getElementById('dialog-description').textContent = data.description;

  // Render otomatis 3 kotak gambar, caption di bawahnya, dan teks secara berurutan
  const sectionsContainer = document.getElementById('dialog-sections');
  if (sectionsContainer && data.sections) {
    sectionsContainer.innerHTML = data.sections.map(sec => `
      <div class="case-section">
        <div class="case-image-box">
          <img src="${sec.img}" alt="${sec.title}">
        </div>
        <div style="font-size: 0.83rem; color: #94a3b8; text-align: center; margin-bottom: 16px; font-style: italic;">
          ${sec.caption}
        </div>
        <h4>${sec.title}</h4>
        <p>${sec.text}</p>
      </div>
    `).join('');
  }

  if (typeof dialog.showModal === 'function') dialog.showModal();
}));

document.querySelectorAll('.close, .dismiss').forEach(button => button.addEventListener('click', () => dialog?.close()));
if (dialog) dialog.addEventListener('click', e => {
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
});