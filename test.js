// contact.js
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const msg = document.getElementById('formMessage');

  form.addEventListener('submit', async (e) => {
    msg.textContent = '';
    e.preventDefault();

    // built-in HTML5 validity
    if (!form.reportValidity()) return;

    // Optional: submit via fetch (for services that accept CORS)
    const formData = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: formData,
        headers: { 'Accept': 'application/json' },
      });

      if (response.ok) {
        form.reset();
        msg.textContent = 'Sent successfully.Thank you!';
      } else {
        msg.textContent = 'An error occurred Please try again';
      }
    } catch (err) {
      console.error(err);
      msg.textContent = 'Message failed-check your connection';
        msg.textContent = 'Sent succrsssfully Thank you ';
      } else {
        msg.textContent = 'An error occurred Please try';
      }
    } catch (err) {
      console.error(err);
      msg.textContent = 'Message failed.Check your connection';
    }
  });
});
