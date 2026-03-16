// ── EmailJS ─────────────────────────────────────
// Configura estos 3 valores desde tu cuenta de EmailJS:
var EMAILJS_PUBLIC_KEY = 'sV__Gayr8X0SpM0nD';
var EMAILJS_SERVICE_ID = 'service_1t5hnu5';
var EMAILJS_TEMPLATE_ID = 'template_t55pq75';

emailjs.init(EMAILJS_PUBLIC_KEY);
// ─────────────────────────────────────────────────

document.getElementById('contact-form').addEventListener('submit', function (e) {
  e.preventDefault();

  var form = this;
  var emailInput = document.getElementById('email');
  var emailError = document.getElementById('email-error');
  var successMsg = document.getElementById('success-msg');
  var button = form.querySelector('button');
  var email = emailInput.value.trim();
  var message = document.getElementById('message').value.trim();

  emailError.textContent = '';
  successMsg.textContent = '';
  successMsg.className = 'success';

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    emailError.textContent = 'Introdueix un correu electrònic vàlid.';
    emailInput.focus();
    return;
  }

  if (!message) {
    emailInput.focus();
    return;
  }

  button.disabled = true;
  button.textContent = 'Enviant…';

  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
    from_email: email,
    message: message
  }).then(function () {
    successMsg.textContent = 'Missatge enviat correctament!';
    successMsg.className = 'success';
    form.reset();
  }).catch(function (err) {
    console.error('EmailJS error:', err);
    successMsg.textContent = "Error en enviar el missatge. Torna-ho a intentar.";
    successMsg.className = 'success error-msg';
  }).finally(function () {
    button.disabled = false;
    button.textContent = 'Enviar';
  });
});
