const textEl = document.getElementById("typing-text");
const roles = ["Web Developer", "Front End Developer", "Back End Developer", "Problem Solver"];
let index = 0, charIndex = 0, currentRole = '', isDeleting = false;

function type() {
  if (index >= roles.length) index = 0;
  currentRole = roles[index];
  charIndex += isDeleting ? -1 : 1;
  textEl.textContent = currentRole.substring(0, charIndex);

  if (!isDeleting && charIndex === currentRole.length) {
    isDeleting = true;
    setTimeout(type, 1500);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    index++;
    setTimeout(type, 500);
  } else {
    setTimeout(type, isDeleting ? 50 : 100);
  }
}

// Projects
const projects = [
  {
    title: "Portfolio Website",
    description: "A personal portfolio showcasing my skills and projects, built with modern web technologies.",
    image: "https://tse4.mm.bing.net/th/id/OIP.5ze0B__qJyjiFDwKo-YDgwHaDt?pid=Api&P=0&h=180",
    link: "https://github.com/yourusername/portfolio"
  },
  {
    title: "E-commerce Project",
    description: "A full-stack e-commerce platform with user authentication, product listings, and a shopping cart.",
    image: "https://tse1.mm.bing.net/th/id/OIP.arQQnBm2AgHC85pORiJEhgHaE8?pid=Api",
    link: "https://github.com/TeamMembers6/Mini-E-commerce"
  },
  {
    title: "Attendance Management System",
    description: "A system for tracking student attendance using QR codes and a web dashboard for management.",
    image: "https://up.yimg.com/ib/th/id/OIP.MiG1UvFCaOZiZ4iOW2QRNQHaES?pid=Api&rs=1&c=1&qlt=95&w=171&h=99",
    link: "https://github.com/TeamMembers6/Attendance"
  },
  {
    title: "Weather App",
    description: "Fetches live weather data from an API and displays it in a clean, user-friendly interface.",
    image: "https://tse1.mm.bing.net/th/id/OIP.9j71VBs_v0mqW3wRjtHahAHaHa?pid=Api&P=0&h=180",
    link: "https://github.com/TeamMembers6/WeatherApp"
  }
];

const projectsContainer = document.getElementById("projects-container");
function createProjectCards() {
  projects.forEach(project => {
    const projectCard = document.createElement("div");
    projectCard.classList.add("project-card");
    projectCard.innerHTML = `
      <img src="${project.image}" alt="${project.title} screenshot">
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <a href="${project.link}" target="_blank">View Project</a>
    `;
    projectsContainer.appendChild(projectCard);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  createProjectCards();
  type();

  // Smooth scrolling
  document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
      if (document.querySelector('.nav-links').classList.contains('active')) toggleMenu();
    });
  });

  // Mobile menu
  const navLinks = document.querySelector('.nav-links');
  window.toggleMenu = () => navLinks.classList.toggle('active');

  // Fade-in animations
  const fadeElements = document.querySelectorAll('.fade-in');
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  fadeElements.forEach(el => { el.classList.remove('fade-in'); observer.observe(el); });

  // Contact form
  const contactForm = document.querySelector('.contact-form');
  const formMessage = document.getElementById('form-message');
  const submitButton = document.querySelector('.submit-button');

  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    submitButton.disabled = true;
    formMessage.textContent = 'Sending message...';
    formMessage.style.color = '#0077b6';

    setTimeout(() => {
      formMessage.textContent = 'Message sent successfully!';
      formMessage.style.color = '#28a745';
      contactForm.reset();
      submitButton.disabled = false;
    }, 2000);
  });
});
