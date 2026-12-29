const form = document.querySelector('#enquiry-form');
const status = document.querySelector('#form-status');
document.querySelector('#year').textContent = new Date().getFullYear();
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const brief = `Project enquiry

Name: ${data.get('name')}
Email: ${data.get('email')}
Category: ${data.get('category')}
Budget: ${data.get('budget') || 'Not specified'}

Project description:
${data.get('description')}

Additional requirements:
${data.get('requirements') || 'None specified'}`;
  window.location.href = `mailto:wazobyte@gmail.com?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(brief)}`;
  status.textContent =
    'Your email app should open with the brief ready to send.';
});

document.querySelectorAll('.service-flip').forEach((card) => {
  const front = card.querySelector('.service-front');
  const back = card.querySelector('.service-back');
  const showPricing = front.querySelector('[data-flip]');
  const showService = back.querySelector('[data-flip]');

  showPricing.hidden = false;
  back.hidden = false;

  function flip(showBack) {
    card.classList.toggle('is-flipped', showBack);
    const incoming = showBack ? back : front;
    const outgoing = showBack ? front : back;
    incoming.inert = false;
    incoming.querySelector('[data-flip]').focus({ preventScroll: true });
    outgoing.inert = true;
  }

  showPricing.addEventListener('click', () => flip(true));
  showService.addEventListener('click', () => flip(false));
});
