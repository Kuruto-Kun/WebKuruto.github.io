// Hamburger Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        // Smooth scroll to section
        const target = document.querySelector(link.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
        // Show active section
        document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
        target.classList.add('active');
    });
});

// EmailJS Integration
emailjs.init('YOUR_PUBLIC_KEY'); // Ganti dengan public key EmailJS Anda

document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
        from_name: name,
        from_email: email,
        message: message
    }).then(function(response) {
        document.getElementById('response').innerText = 'Email sent successfully!';
        document.getElementById('contact-form').reset();
    }, function(error) {
        document.getElementById('response').innerText = 'Failed to send email. Try again.';
    });
});
