let token = '';

function login() {
  fetch('/api/usuarios/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: user.value, password: pass.value })
  })
    .then(r => r.json())
    .then(d => {
      if (d.token) {
        token = d.token;
        login.style.display = 'none';
        app.style.display = '';
        cargarLibros();
      } else {
        loginMsg.textContent = d.mensaje || 'Error';
      }
    });
}

function logout() {
  token = '';
  login.style.display = '';
  app.style.display = 'none';
}

function cargarLibros() {
  fetch('/api/libros')
    .then(r => r.json())
    .then(libros => {
      libros.innerHTML = '';
      libros.forEach(libro => {
        const li = document.createElement('li');
        li.textContent = `${libro.titulo} - ${libro.autor} (${libro.anio}) [${libro.estado}]`;
        libros.appendChild(li);
      });
    });
}

function agregarLibro() {
  fetch('/api/libros', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + token
    },
    body: JSON.stringify({
      titulo: titulo.value,
      autor: autor.value,
      anio: anio.value,
      estado: estado.value
    })
  })
    .then(r => r.json())
    .then(() => cargarLibros());
}
