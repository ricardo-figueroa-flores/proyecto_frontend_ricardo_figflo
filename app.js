// Modal + Login + Reemplazo de alert() con SweetAlert2
document.addEventListener('DOMContentLoaded', () => {
  const loginBtn   = document.getElementById('loginBtn');
  const loginModal = document.getElementById('loginModal');
  const closeModal = document.getElementById('closeModal');
  const form       = document.getElementById('formLogin');
  const userName   = document.getElementById('userName');

  if (loginBtn && loginModal && closeModal) {
    loginBtn.addEventListener('click', () => {
      loginModal.style.display = 'block';
    });
    closeModal.addEventListener('click', () => {
      loginModal.style.display = 'none';
    });
    window.addEventListener('click', (e) => {
      if (e.target === loginModal) loginModal.style.display = 'none';
    });
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const cuenta = (document.getElementById('login') || {}).value;
      const contrasena = (document.getElementById('password') || {}).value;

      try {
        const res = await fetch('http://localhost:4000/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ cuenta, contrasena })
        });

        const data = await res.json().catch(() => ({}));

        if (res.ok && data && data.usuario && data.usuario.cuenta) {
          // OK
          // Guarda credenciales en localStorage SOLO para práctica
          try {
            localStorage.setItem('login', String(cuenta));
            localStorage.setItem('contrasena', String(contrasena));
          } catch (e) { console.warn('No se pudo usar localStorage:', e); }

          Swal.fire({
            icon: 'success',
            title: 'Acceso permitido',
            text: `Bienvenido, ${data.usuario.cuenta}`,
          });
          if (userName) userName.textContent = data.usuario.cuenta;
          if (loginModal) loginModal.style.display = 'none';
        } else {
          // Error de credenciales
          const msg = (data && data.error) ? data.error : `Error ${res.status}: ${res.statusText}`;
          Swal.fire({
            icon: 'error',
            title: 'Acceso denegado',
            text: msg
          });
          // limpiar
          const loginInput = document.getElementById('login');
          const passInput  = document.getElementById('password');
          if (loginInput) loginInput.value = '';
          if (passInput)  passInput.value  = '';
        }
      } catch (err) {
        console.error(err);
        Swal.fire({
          icon: 'error',
          title: 'Sin conexión',
          text: 'No se pudo contactar el servidor.'
        });
      }
    });
  }
});
