// ===================== javaScript =====================
document.addEventListener('DOMContentLoaded', () => {
  // Set current year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Reveal on scroll (IntersectionObserver)  slide up to animate
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('show');
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.fade-item').forEach(el => observer.observe(el));

  // Form validation 
  const form = document.getElementById('contactForm');
  const formAlert = document.getElementById('formAlert');

  function validateName(v) { return v && v.trim().length >= 2; }
  function validateEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  function validateMessage(v) { return v && v.trim().length >= 10; }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    // Toggle Bootstrap validation UI
    name.classList.toggle('is-invalid', !validateName(name.value));
    email.classList.toggle('is-invalid', !validateEmail(email.value));
    message.classList.toggle('is-invalid', !validateMessage(message.value));

    const valid = validateName(name.value) && validateEmail(email.value) && validateMessage(message.value);

    if (valid) {
      // Simulate success
      formAlert.className = 'alert alert-success';
      formAlert.textContent = 'Message sent successfully! I will get back to you ASAP.';
      form.reset();
      // Remove validation UI
      ['name','email','message'].forEach(id => document.getElementById(id).classList.remove('is-invalid'));
    } else {
      formAlert.className = 'alert alert-danger';
      formAlert.textContent = 'Please fix the errors and try again.';
    }
  });
});

// ===================== jQuery =====================
$(function () {
  // Smooth scroll for nav links (jQuery)
  $('a.nav-link, a.btn, a#backToTop').on('click', function (e) {
    const target = $(this).attr('href');
    if (target && target.startsWith('#')) {
      e.preventDefault();
      $('html, body').animate(
        { scrollTop: $(target).offset().top - 70 },
        500
      );
    }
  });

  // Update active nav item on scroll 
  $('#mainNav .nav-link').on('click', function () {
    $('#mainNav .nav-link').removeClass('active');
    $(this).addClass('active');
  });

  // Back-to-top visibility
  const $btnTop = $('#backToTop');
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 300) {
      $btnTop.fadeIn(200);
    } else {
      $btnTop.fadeOut(200);
    }
  });
  $btnTop.hide(); // start hidden

  // Portfolio modal 
  $('.portfolio-item').on('click', function (e) {
    e.preventDefault();
    const imgSrc = $(this).data('img');
    const title = $(this).data('title') || 'Project';

    $('#portfolioModalLabel').text(title);
    $('#portfolioModalImg').attr('src', imgSrc);

    const modalEl = document.getElementById('portfolioModal');
    const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    modal.show();
  });
});
