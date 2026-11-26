// Pone la misma cabecera (navbar de Bootstrap) y el mismo footer en todas las páginas.
// Uso: node tools/layout.js
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const pages = ["index", "catalogo", "producto", "contacto", "login", "registro", "pago"];

const links = [
  ["index.html", "Inicio"],
  ["catalogo.html", "Catálogo"],
  ["producto.html", "Juego destacado"],
  ["contacto.html", "Contacto"],
];

const header = (page) => `<header class="header sticky-top">
  <nav class="navbar navbar-expand-lg" data-bs-theme="dark" aria-label="Navegación principal">
    <div class="container">
      <a href="index.html" class="navbar-brand brand-logo" aria-label="PixelVault, inicio">Pixel<span>Vault</span></a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Abrir menú">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="menu">
        <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-3">
${links.map(([href, txt]) => {
  const on = href === page + ".html";
  return `          <li class="nav-item"><a class="nav-link${on ? " active" : ""}" href="${href}"${on ? ' aria-current="page"' : ""}>${txt}</a></li>`;
}).join("\n")}
          <li class="nav-item"><a class="nav-link${page === "pago" ? " active" : ""}" href="pago.html"${page === "pago" ? ' aria-current="page"' : ""}>Carrito <span class="badge rounded-pill text-bg-primary cart-count" data-carrito>0</span></a></li>
          <li class="nav-item"><a class="btn btn-outline${page === "login" || page === "registro" ? " active" : ""}" href="login.html">Entrar</a></li>
        </ul>
      </div>
    </div>
  </nav>
</header>`;

const footer = `<footer class="footer">
  <div class="container footer-grid">
    <div class="footer-col">
      <a href="index.html" class="brand-logo">Pixel<span>Vault</span></a>
      <p>Tu tienda de videojuegos en clave digital y edición física.</p>
    </div>
    <nav class="footer-col" aria-label="Enlaces de la tienda">
      <h2>Tienda</h2>
      <a href="index.html">Inicio</a>
      <a href="catalogo.html">Catálogo</a>
      <a href="producto.html">Juego destacado</a>
      <a href="contacto.html">Contacto</a>
    </nav>
    <nav class="footer-col" aria-label="Enlaces de tu cuenta">
      <h2>Mi cuenta</h2>
      <a href="login.html">Iniciar sesión</a>
      <a href="registro.html">Crear cuenta</a>
      <a href="pago.html">Carrito y pago</a>
    </nav>
    <div class="footer-col">
      <h2>Ayuda</h2>
      <p>ayuda@pixelvault.com</p>
      <p>Soporte 24 horas, todos los días</p>
    </div>
  </div>
  <div class="container footer-bottom">
    <p>© 2026 PixelVault · Proyecto académico</p>
    <p class="cc-license">
      <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es" rel="license noopener" target="_blank">
        <img src="https://licensebuttons.net/l/by-nc-sa/4.0/88x31.png" alt="Licencia Creative Commons BY-NC-SA 4.0" width="88" height="31">
      </a>
      Este sitio se publica bajo licencia
      <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es" rel="license noopener" target="_blank">Creative Commons Atribución-NoComercial-CompartirIgual 4.0</a>.
    </p>
  </div>
</footer>`;

// Modal de Bootstrap para avisar al usuario (compra, registro, inicio de sesión...)
const modal = `<div class="modal fade" id="aviso" tabindex="-1" aria-labelledby="aviso-titulo" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content">
      <div class="modal-header border-0 pb-0">
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
      </div>
      <div class="modal-body text-center pt-0">
        <div class="modal-icon" aria-hidden="true">✔</div>
        <h2 class="modal-title fs-4 mb-2" id="aviso-titulo">¡Hecho!</h2>
        <p class="text-body-secondary mb-0" id="aviso-texto"></p>
      </div>
      <div class="modal-footer border-0 justify-content-center pb-4" id="aviso-botones">
        <button type="button" class="btn btn-primary" data-bs-dismiss="modal">Aceptar</button>
      </div>
    </div>
  </div>
</div>`;

for (const p of pages) {
  const file = path.join(root, p + ".html");
  if (!fs.existsSync(file)) continue;
  let t = fs.readFileSync(file, "utf8");
  t = t.replace(/<html lang="es"[^>]*>/, '<html lang="es" data-bs-theme="dark">');
  t = t.replace(/<header class="header[^"]*">[\s\S]*?<\/header>/, header(p));
  t = t.replace(/<footer class="footer">[\s\S]*?\n<\/footer>/, footer);
  if (!t.includes('id="aviso"')) {
    t = t.replace(/(<script src="(juegos|script)\.js"><\/script>)/, modal + "\n$1");
  }
  if (!t.includes("bootstrap.bundle.min.js")) {
    t = t.replace(/(<script src="(juegos|script)\.js"><\/script>)/, '<script src="assets/js/bootstrap.bundle.min.js"></script>\n$1');
  }
  fs.writeFileSync(file, t);
  console.log("ok", p);
}
