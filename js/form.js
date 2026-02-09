/* ===== CONTACT FORM VALIDATION ===== */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const fields = {
    name: {
      element: document.getElementById('name'),
      error: document.getElementById('name-error'),
      validate: (value) => {
        if (!value.trim()) return 'Please enter your name';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        return '';
      }
    },
    email: {
      element: document.getElementById('email'),
      error: document.getElementById('email-error'),
      validate: (value) => {
        if (!value.trim()) return 'Please enter your email address';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value.trim())) return 'Please enter a valid email address';
        return '';
      }
    },
    message: {
      element: document.getElementById('message'),
      error: document.getElementById('message-error'),
      validate: (value) => {
        if (!value.trim()) return 'Please enter your message';
        if (value.trim().length < 10) return 'Message must be at least 10 characters';
        return '';
      }
    }
  };

  // Real-time validation on blur
  Object.values(fields).forEach(field => {
    if (field.element) {
      field.element.addEventListener('blur', () => {
        validateField(field);
      });

      // Clear error on input
      field.element.addEventListener('input', () => {
        if (field.element.classList.contains('error')) {
          validateField(field);
        }
      });
    }
  });

  function validateField(field) {
    const errorMsg = field.validate(field.element.value);
    if (errorMsg) {
      field.element.classList.add('error');
      field.error.textContent = errorMsg;
      return false;
    } else {
      field.element.classList.remove('error');
      field.error.textContent = '';
      return true;
    }
  }

  function validateAll() {
    let isValid = true;
    Object.values(fields).forEach(field => {
      if (!validateField(field)) {
        isValid = false;
      }
    });
    return isValid;
  }

  // Form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!validateAll()) {
      // Focus the first invalid field
      const firstError = form.querySelector('.error');
      if (firstError) firstError.focus();
      return;
    }

    const submitBtn = document.getElementById('submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');

    // Show loading state
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-flex';

    // Simulate submission (no backend)
    setTimeout(() => {
      // Hide form, show success
      form.style.display = 'none';
      const successEl = document.getElementById('form-success');
      if (successEl) {
        successEl.style.display = 'block';
        successEl.classList.add('show');
      }

      // Reset button state
      submitBtn.disabled = false;
      btnText.style.display = 'inline';
      btnLoader.style.display = 'none';
    }, 1500);
  });

  // Pre-fill product interest from URL hash
  const hash = window.location.hash;
  if (hash && hash.includes('product=')) {
    const productId = hash.split('product=')[1];
    const select = document.getElementById('product-interest');
    if (select && productId) {
      select.value = productId;
    }
  }
});
