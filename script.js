const form = document.querySelector('#enquiry-form');
const status = document.querySelector('#form-status');
const reply = document.querySelector('#reply-method');
const whatsapp = form.elements.whatsapp;
const preview = document.querySelector('#brief-preview');
const briefText = document.querySelector('#brief-text');
const emailLink = document.querySelector('#brief-email');

document.querySelector('#year').textContent = new Date().getFullYear();
form.querySelector('[type="submit"]').disabled = false;

function updateReplyMethod() {
  const useWhatsApp = reply.value === 'WhatsApp';
  whatsapp.disabled = !useWhatsApp;
  whatsapp.required = useWhatsApp;
  document.querySelector('#whatsapp-field').hidden = !useWhatsApp;
}

form.addEventListener('input', () => {
  preview.hidden = true;
  status.textContent = '';
});
reply.addEventListener('change', updateReplyMethod);
updateReplyMethod();

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get('name').trim();
  const description = data.get('description').trim();
  const phone = data.get('whatsapp')?.trim();

  if (!name || !description) {
    status.textContent = !name ? 'Enter your name.' : 'Describe what you need help with.';
    form.elements[!name ? 'name' : 'description'].focus();
    return;
  }
  if (!whatsapp.disabled && (!/^\+?[\d ()-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, '')))) {
    status.textContent = 'Enter a valid WhatsApp number with its country code.';
    whatsapp.focus();
    return;
  }

  const brief = [
    'Project enquiry',
    '',
    'Name: ' + name,
    'Email: ' + data.get('email'),
    'Business: ' + (data.get('business').trim() || 'Not specified'),
    'Project type: ' + data.get('category'),
    'Budget: ' + (data.get('budget').trim() || 'Not specified'),
    'Target date: ' + (data.get('deadline') || 'Not specified'),
    'Preferred reply: ' + reply.value + (phone ? ' (' + phone + ')' : ''),
    '',
    description,
    '',
    'Additional requirements: ' + (data.get('requirements').trim() || 'None specified'),
  ].join('\n');

  briefText.value = brief;
  emailLink.href = 'mailto:wazobyte@gmail.com?subject=Project%20enquiry&body=' + encodeURIComponent(brief);
  preview.hidden = false;
  status.textContent = 'Your brief is ready to review. Nothing has been sent.';
  briefText.focus();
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
