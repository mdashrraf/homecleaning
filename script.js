document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('leadForm');
  const successMsg = document.getElementById('successMsg');

  const nameInput = document.getElementById('name');
  const phoneInput = document.getElementById('phone');
  const locationInput = document.getElementById('location');

  const nameError = document.getElementById('nameError');
  const phoneError = document.getElementById('phoneError');
  const locationError = document.getElementById('locationError');

  function validatePhone(val) {
    const cleaned = val.replace(/\s/g, '');
    return /^[689]\d{7}$/.test(cleaned);
  }

  function setError(input, errorEl, wrapClass) {
    if (wrapClass) {
      input.closest('.input-prefix-wrap').classList.add('is-invalid');
    } else {
      input.classList.add('is-invalid');
    }
    errorEl.classList.add('visible');
  }

  function clearError(input, errorEl, wrapClass) {
    if (wrapClass) {
      input.closest('.input-prefix-wrap').classList.remove('is-invalid');
    } else {
      input.classList.remove('is-invalid');
    }
    errorEl.classList.remove('visible');
  }

  nameInput.addEventListener('blur', () => {
    if (!nameInput.value.trim()) {
      setError(nameInput, nameError);
    } else {
      clearError(nameInput, nameError);
    }
  });

  phoneInput.addEventListener('blur', () => {
    if (!validatePhone(phoneInput.value.trim())) {
      setError(phoneInput, phoneError, true);
    } else {
      clearError(phoneInput, phoneError, true);
    }
  });

  locationInput.addEventListener('blur', () => {
    if (!locationInput.value.trim()) {
      setError(locationInput, locationError);
    } else {
      clearError(locationInput, locationError);
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let valid = true;

    if (!nameInput.value.trim()) {
      setError(nameInput, nameError);
      valid = false;
    } else {
      clearError(nameInput, nameError);
    }

    if (!validatePhone(phoneInput.value.trim())) {
      setError(phoneInput, phoneError, true);
      valid = false;
    } else {
      clearError(phoneInput, phoneError, true);
    }

    if (!locationInput.value.trim()) {
      setError(locationInput, locationError);
      valid = false;
    } else {
      clearError(locationInput, locationError);
    }

    if (!valid) return;

    const name = encodeURIComponent(nameInput.value.trim());
    const phone = encodeURIComponent('+65' + phoneInput.value.trim());
    const location = encodeURIComponent(locationInput.value.trim());

    const waMsg = `Hi! I'd like to book a home cleaning.%0AName: ${name}%0APhone: ${phone}%0ALocation: ${location}`;
    const waUrl = `https://wa.me/6584233346?text=${waMsg}`;

    form.style.display = 'none';
    successMsg.classList.add('visible');

    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 800);
  });
});