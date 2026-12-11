// Menú per a pantalles petites i formulari de contacte
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    navigation.classList.toggle('open');
    const isOpen = navigation.classList.contains('open');
    menuButton.setAttribute('aria-expanded', isOpen);
    menuButton.textContent = isOpen ? '×' : '☰';
  });
}

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const subject = encodeURIComponent(formData.get('subject'));
    const message = encodeURIComponent(
      `Nom: ${formData.get('name')}\nCorreu: ${formData.get('email')}\n\n${formData.get('message')}`
    );
    window.location.href = `mailto:dbujalancecalderon@gmail.com?subject=${subject}&body=${message}`;
  });
}
