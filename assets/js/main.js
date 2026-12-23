const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 12);
});

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach((element) => {
  revealObserver.observe(element);
});

const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox.querySelector('img');

document.querySelectorAll('.gallery-item img').forEach((image) => {
  image.parentElement.addEventListener('click', () => {
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  });
});

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImage.src = '';
  document.body.style.overflow = '';
}

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox || event.target.closest('.lightbox-close')) {
    closeLightbox();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !lightbox.hidden) closeLightbox();
});

const bookingForm = document.getElementById('booking-form');
const formMessage = document.getElementById('form-message');

bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(bookingForm);
  const name = String(data.get('name') || '').trim();
  const email = String(data.get('email') || '').trim();
  const checkin = String(data.get('checkin') || '');
  const checkout = String(data.get('checkout') || '');
  const room = String(data.get('room') || '');

  formMessage.className = 'form-message';

  if (!name || !email || !checkin || !checkout || !room) {
    formMessage.textContent = 'Please complete all required fields.';
    formMessage.classList.add('error');
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formMessage.textContent = 'Please enter a valid email address.';
    formMessage.classList.add('error');
    return;
  }

  if (new Date(checkout) <= new Date(checkin)) {
    formMessage.textContent = 'Check-out must be after check-in.';
    formMessage.classList.add('error');
    return;
  }

  formMessage.textContent = `Thank you, ${name}. Your fictional ${room} enquiry has been received.`;
  bookingForm.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();
