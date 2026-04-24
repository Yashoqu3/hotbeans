/* ============================================================
   HOT BEANS WEB — main.js
   ============================================================ */

/* ---------- MOBILE NAV TOGGLE ---------- */
function toggleMenu() {
  const navLinks = document.querySelector('.nav-links');
  navLinks.classList.toggle('open');
}

// Close nav when a link is clicked
document.addEventListener('DOMContentLoaded', function () {
  const links = document.querySelectorAll('.nav-links a');
  links.forEach(function (link) {
    link.addEventListener('click', function () {
      document.querySelector('.nav-links').classList.remove('open');
    });
  });

  /* ---------- NAVBAR SCROLL SHADOW ---------- */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 10) {
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,.1)';
      } else {
        navbar.style.boxShadow = 'none';
      }
    });
  }

  /* ---------- APPLICATION FORM VALIDATION ---------- */
  const form = document.getElementById('apply-form');
  if (!form) return;

  const requiredFields = [
    { id: 'first-name',    errId: 'err-first-name',    msg: 'Please enter your first name.' },
    { id: 'last-name',     errId: 'err-last-name',     msg: 'Please enter your last name.' },
    { id: 'email',         errId: 'err-email',         msg: 'Please enter a valid email address.' },
    { id: 'role',          errId: 'err-role',          msg: 'Please select the role you are applying for.' },
    { id: 'portfolio',     errId: 'err-portfolio',     msg: 'Please enter your portfolio or GitHub URL.' },
    { id: 'qualifications',errId: 'err-qualifications',msg: 'Please tell us about your relevant qualifications.' },
    { id: 'why',           errId: 'err-why',           msg: 'Please tell us why you want to join.' },
    { id: 'availability',  errId: 'err-availability',  msg: 'Please select your availability.' },
  ];

  function showError(field, errEl, msg) {
    field.classList.add('invalid');
    errEl.textContent = msg;
  }

  function clearError(field, errEl) {
    field.classList.remove('invalid');
    errEl.textContent = '';
  }

  // Live validation on blur
  requiredFields.forEach(function (item) {
    const field = document.getElementById(item.id);
    const errEl = document.getElementById(item.errId);
    if (!field || !errEl) return;

    field.addEventListener('blur', function () {
      if (!field.value.trim()) {
        showError(field, errEl, item.msg);
      } else if (field.type === 'email' && !isValidEmail(field.value)) {
        showError(field, errEl, 'Please enter a valid email address (e.g. you@example.com).');
      } else if (field.type === 'url' && !isValidURL(field.value)) {
        showError(field, errEl, 'Please enter a valid URL starting with https://');
      } else {
        clearError(field, errEl);
      }
    });

    field.addEventListener('input', function () {
      if (field.value.trim()) clearError(field, errEl);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    requiredFields.forEach(function (item) {
      const field = document.getElementById(item.id);
      const errEl = document.getElementById(item.errId);
      if (!field || !errEl) return;

      if (!field.value.trim()) {
        showError(field, errEl, item.msg);
        valid = false;
      } else if (field.type === 'email' && !isValidEmail(field.value)) {
        showError(field, errEl, 'Please enter a valid email address.');
        valid = false;
      } else if (field.type === 'url' && !isValidURL(field.value)) {
        showError(field, errEl, 'Please enter a valid URL starting with https://');
        valid = false;
      } else {
        clearError(field, errEl);
      }
    });

    // Consent checkbox
    const consent = document.getElementById('consent');
    const consentErr = document.getElementById('err-consent');
    if (!consent.checked) {
      consentErr.textContent = 'You must agree to the terms to submit your application.';
      valid = false;
    } else {
      consentErr.textContent = '';
    }

    if (valid) {
      // Simulate submission: hide form, show success
      form.style.display = 'none';
      const successEl = document.getElementById('form-success');
      if (successEl) {
        successEl.classList.remove('hidden');
        successEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      // Scroll to first error
      const firstInvalid = form.querySelector('.invalid, .field-error:not(:empty)');
      if (firstInvalid) {
        firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  });
});

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidURL(url) {
  try {
    const u = new URL(url);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch (_) {
    return false;
  }
}
