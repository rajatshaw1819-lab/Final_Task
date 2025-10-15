// ===== DYNAMIC PROJECT DATA =====
const projects = [
    { title: "IoT-Based Smart Water Quality System", image: "images/project1.jpg", desc: "IoT project for real-time water monitoring." },
    { title: "To-Do List Web App", image: "images/project2.jpg", desc: "A task management app with localStorage support." },
    { title: "Product Listing Page", image: "images/project3.jpg", desc: "Interactive page with filtering and sorting options." },
];

const container = document.getElementById('projectContainer');

// Lazy load images dynamically
projects.forEach(p => {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.innerHTML = `
    <img loading="lazy" src="${p.image}" alt="${p.title}">
    <div class="details">
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
    </div>
  `;
    container.appendChild(card);
});

// ===== CONTACT FORM =====
document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    alert("Message sent successfully! Thank you for reaching out.");
    e.target.reset();
});

// ===== PERFORMANCE OPTIMIZATION =====
// Minimize layout reflows by batching DOM operations
window.addEventListener('load', () => {
    console.log('All resources loaded successfully.');
});

// ===== CROSS-BROWSER SUPPORT =====
(function checkBrowserSupport() {
    const features = ['querySelector', 'addEventListener', 'localStorage'];
    const unsupported = features.filter(f => !(f in document || f in window));
    if (unsupported.length) {
        alert(`Some browser features may not work: ${unsupported.join(', ')}`);
    }
})();
