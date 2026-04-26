// =====================
// CURSOR CUSTOMIZADO
// (só funciona em desktop)
// =====================
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');

let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateRing() {
  ringX += (mouseX - ringX) * 0.15;
  ringY += (mouseY - ringY) * 0.15;
  ring.style.left = ringX + 'px';
  ring.style.top = ringY + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();


// =====================
// NAVBAR COM SCROLL
// =====================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});


// =====================
// MENU HAMBURGUER (MOBILE)
// =====================
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

menuBtn.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  menuBtn.classList.toggle('open', isOpen);

  // Trava o scroll do body quando o menu está aberto
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Fecha o menu ao clicar em qualquer link
function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  menuBtn.classList.remove('open');
  document.body.style.overflow = '';
}


// =====================
// ANIMAÇÃO FADE-UP AO ROLAR
// =====================
const fadeElements = document.querySelectorAll('.fade-up');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

fadeElements.forEach((el) => observer.observe(el));


// =====================
// FORMULÁRIO (FORMCARRY)
// =====================
const form = document.getElementById('contactForm');
const successMessage = document.getElementById('formSuccess');

form.addEventListener('submit', function () {
  // Aguarda 1 segundo (tempo do Formcarry processar) e mostra confirmação
  setTimeout(() => {
    form.style.display = 'none';
    successMessage.style.display = 'block';
  }, 1000);
});
