

(function () {
  const form       = document.getElementById('ticketForm');
  const successMsg = document.getElementById('successMsg');
  const submitBtn  = document.getElementById('submitBtn');
  const resetBtn   = document.getElementById('resetBtn');

  if (!form) return;


  const validators = {
    fullName:   v => v.trim().length >= 2 ? '' : 'Ingresa tu nombre completo.',
    email:      v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Correo electrónico inválido.',
    phone:      v => v.trim().length >= 7 ? '' : 'Ingresa un teléfono válido.',
    ticketType: v => v ? '' : 'Selecciona un tipo de ticket.',
  };


  function setFieldState(id, errorMsg) {
    const wrapper = document.getElementById('field' + id.charAt(0).toUpperCase() + id.slice(1));
    const input   = document.getElementById(id);
    const errEl   = document.getElementById(id + '-error');

    if (!input || !errEl) return;

    if (errorMsg) {
      input.classList.add('error');
      input.classList.remove('valid');
      errEl.textContent = errorMsg;
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.classList.remove('error');
      input.classList.add('valid');
      errEl.textContent = '';
      input.setAttribute('aria-invalid', 'false');
    }
  }


  Object.keys(validators).forEach(id => {
    const input = document.getElementById(id);
    if (!input) return;
    input.addEventListener('blur', () => {
      setFieldState(id, validators[id](input.value));
    });
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) {
        setFieldState(id, validators[id](input.value));
      }
    });
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();

    let hasError = false;
    Object.keys(validators).forEach(id => {
      const input = document.getElementById(id);
      const error = input ? validators[id](input.value) : 'Campo requerido.';
      setFieldState(id, error);
      if (error) hasError = true;
    });

    if (hasError) return;

    /* Simulate async submit */
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    await new Promise(r => setTimeout(r, 1800));

    form.hidden      = true;
    successMsg.hidden = false;
  });

  /* ── Reset ── */
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      form.hidden       = false;
      successMsg.hidden = true;
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;

      /* Clear all field states */
      Object.keys(validators).forEach(id => {
        const input = document.getElementById(id);
        if (input) {
          input.classList.remove('valid', 'error');
          const errEl = document.getElementById(id + '-error');
          if (errEl) errEl.textContent = '';
        }
      });
    });
  }
})();
