// WhatsApp destination in international format, without + or spaces.
const WHATSAPP_NUMBER = '254707936279';

const bookingForm = document.getElementById('bookingForm');
const formMessage = document.getElementById('formMessage');

if (bookingForm) {
  const preferredDate = bookingForm.elements.namedItem('date');
  if (preferredDate) {
    const today = new Date();
    const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
    preferredDate.min = localToday;
  }

  bookingForm.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!bookingForm.reportValidity()) return;

    const data = new FormData(bookingForm);
    const message = [
      'Hello Desjr Productions! I would like to make a booking.',
      '',
      `Name: ${data.get('name')}`,
      `Phone: ${data.get('phone')}`,
      `Email: ${data.get('email') || 'Not provided'}`,
      `Service: ${data.get('service')}`,
      `Preferred date: ${data.get('date') || 'Flexible / To be discussed'}`,
      `Estimated budget: ${data.get('budget') || 'To be discussed'}`,
      '',
      `Project details: ${data.get('details')}`
    ].join('\n');

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    if (formMessage) {
      formMessage.textContent = 'Opening WhatsApp. Review your message and press Send to submit your enquiry.';
    }

    const openedWindow = window.open(whatsappUrl, '_blank');
    if (!openedWindow) {
      window.location.href = whatsappUrl;
    } else {
      openedWindow.opener = null;
    }
  });
}