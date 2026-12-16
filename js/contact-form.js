document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('contactForm');
    const responseFrame = document.getElementById('contactFormFrame');
    const status = document.getElementById('contactFormStatus');
    const honeypot = document.getElementById('website');
    const submitButton = form.querySelector('button[type="submit"]');
    let responseTimer;
    let isSubmitting = false;

    responseFrame.addEventListener('load', function () {
        if (!isSubmitting) {
            return;
        }

        window.clearTimeout(responseTimer);
        isSubmitting = false;
        submitButton.disabled = false;
        status.className = 'mt-3 text-success';
        status.textContent = 'Thanks! Your form submission has been received.';
        form.reset();
    });

    form.addEventListener('submit', function (event) {
        if (honeypot.value.trim() !== '') {
            event.preventDefault();
            status.className = 'mt-3 text-danger';
            status.textContent = 'Unable to submit the form. Please try again.';
            return;
        }

        if (isSubmitting) {
            event.preventDefault();
            return;
        }

        isSubmitting = true;
        submitButton.disabled = true;
        status.className = 'mt-3';
        status.textContent = 'Sending your message...';

        responseTimer = window.setTimeout(function () {
            isSubmitting = false;
            submitButton.disabled = false;
            status.className = 'mt-3 text-danger';
            status.textContent = 'No confirmation came back. Your message may still have been sent; please check before submitting again.';
        }, 20000);
    });
});
