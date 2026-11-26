// PixelVault · script común a todas las páginas.
// El menú móvil, el modal, los tooltips y el acordeón los da Bootstrap (assets/js/bootstrap.bundle.min.js).

const euros = (n) => n.toFixed(2).replace(".", ",") + " €";
const $ = (sel) => document.querySelector(sel);
const hayJuegos = typeof JUEGOS !== "undefined";

/* ---------- 1. Carrito guardado en el navegador (localStorage) ---------- */
const CLAVE_CARRITO = "pixelvault-carrito";
function leerCarrito() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
    // Solo aceptamos juegos que existen, con cantidades de 1 a 5
    return datos.filter((l) => !hayJuegos || JUEGOS[l.id])
      .map((l) => ({ id: String(l.id), fisica: Boolean(l.fisica), cantidad: Math.min(5, Math.max(1, Number(l.cantidad) || 1)) }));
  } catch { return []; }
}
function guardarCarrito(carrito) {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
  pintarContador();
}
function pintarContador() {
  const total = leerCarrito().reduce((n, l) => n + l.cantidad, 0);
  document.querySelectorAll("[data-carrito]").forEach((b) => { b.textContent = total; });
}
pintarContador();

/* ---------- 2. Modal de aviso (Bootstrap Modal) ---------- */
// botones: lista de { texto, href } ; sin href el botón solo cierra el modal
function aviso(titulo, texto, botones = [{ texto: "Aceptar" }]) {
  const el = $("#aviso");
  if (!el || typeof bootstrap === "undefined") { alert(titulo + "\n" + texto); return; }
  $("#aviso-titulo").textContent = titulo;
  $("#aviso-texto").textContent = texto;
  const zona = $("#aviso-botones");
  zona.replaceChildren(...botones.map((b, i) => {
    const btn = document.createElement(b.href ? "a" : "button");
    btn.className = "btn " + (i === botones.length - 1 ? "btn-primary" : "btn-outline-light");
    btn.textContent = b.texto;
    if (b.href) btn.href = b.href;
    else { btn.type = "button"; btn.setAttribute("data-bs-dismiss", "modal"); }
    return btn;
  }));
  bootstrap.Modal.getOrCreateInstance(el).show();
}

/* ---------- 3. Tooltips de Bootstrap ---------- */
if (typeof bootstrap !== "undefined") {
  document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => new bootstrap.Tooltip(el));
}

/* ---------- 4. Validación de formularios al estilo Bootstrap ---------- */
// Si el formulario es válido llama a alEnviar(form); si no, marca los campos en rojo.
function validar(form, alEnviar) {
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (form.checkValidity()) {
      alEnviar(form);
      form.classList.remove("was-validated");
    } else {
      form.classList.add("was-validated");
      form.querySelector(":invalid")?.focus();
    }
  });
}

/* ---------- 5. Inicio: boletín ---------- */
const news = $("#news-form");
if (news) {
  news.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!news.reportValidity()) return;
    news.reset();
    aviso("¡Suscrito!", "Te enviaremos las mejores ofertas una vez por semana.");
  });
}

/* ---------- 6. Catálogo: filtrar juegos por plataforma ---------- */
const filterButtons = document.querySelectorAll(".filter-btn");
if (filterButtons.length) {
  const cards = document.querySelectorAll(".games-grid .game-card");
  const counter = $("#num-juegos");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filtro = btn.dataset.filtro;
      filterButtons.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      let visibles = 0;
      cards.forEach((card) => {
        const ok = filtro === "todos" || card.dataset.plataforma.split(" ").includes(filtro);
        card.hidden = !ok;
        if (ok) visibles++;
      });
      if (counter) counter.textContent = visibles;
    });
  });
}

/* ---------- 7. Detalle del juego (producto.html?id=...) ---------- */
if (hayJuegos && $("#buy-form")) {
  const params = new URLSearchParams(location.search);
  const id = JUEGOS[params.get("id")] ? params.get("id") : "chronos-odyssey";
  const juego = JUEGOS[id];

  document.title = "PixelVault · " + juego.titulo;
  document.querySelectorAll("[data-campo]").forEach((el) => {
    const campo = el.dataset.campo;
    let valor = juego[campo];
    if (campo === "nota") valor = String(valor).replace(".", ",");
    if (campo === "precioAntes") {
      el.hidden = !valor;
      if (valor) valor = euros(valor);
    }
    if (valor !== null && valor !== undefined) el.textContent = valor;
  });

  const cover = $("#prod-cover");
  cover.src = "assets/covers/" + id + ".svg";
  cover.alt = "Portada de " + juego.titulo;

  $("#prod-puntos").replaceChildren(...juego.puntos.map((p) => {
    const li = document.createElement("li");
    li.textContent = p;
    return li;
  }));

  // Precio según formato (digital o físico) y cantidad
  const form = $("#buy-form");
  const calcular = () => {
    const extra = Number(form.formato.value);
    const cantidad = Math.min(5, Math.max(1, Number(form.cantidad.value) || 1));
    $("#precio-final").textContent = euros((juego.precio + extra) * cantidad);
    return cantidad;
  };
  form.addEventListener("change", calcular);
  form.addEventListener("input", calcular);
  calcular();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const cantidad = calcular();
    const fisica = form.formato.value !== "0";
    const carrito = leerCarrito();
    const linea = carrito.find((l) => l.id === id && l.fisica === fisica);
    if (linea) linea.cantidad = Math.min(5, linea.cantidad + cantidad);
    else carrito.push({ id, fisica, cantidad });
    guardarCarrito(carrito);
    aviso("Añadido al carrito",
      cantidad + " × " + juego.titulo + " (" + (fisica ? "edición física" : "clave digital") + ").",
      [{ texto: "Seguir comprando" }, { texto: "Ir a pagar", href: "pago.html" }]);
  });

  // Juegos relacionados (3 distintos del actual)
  const related = $("#related");
  Object.keys(JUEGOS).filter((k) => k !== id).slice(0, 3).forEach((k) => {
    const j = JUEGOS[k];
    const a = document.createElement("a");
    a.className = "card related-card";
    a.href = "producto.html?id=" + k;
    const img = document.createElement("img");
    img.src = "assets/covers/" + k + ".svg";
    img.alt = "Portada de " + j.titulo;
    img.width = 300; img.height = 400; img.loading = "lazy";
    const h3 = document.createElement("h3");
    h3.textContent = j.titulo;
    const p = document.createElement("p");
    p.className = "price";
    p.textContent = euros(j.precio);
    a.append(img, h3, p);
    related.append(a);
  });
}

/* ---------- 8. Iniciar sesión ---------- */
validar($("#login-form"), (form) => {
  const correo = form.email.value;
  form.reset();
  aviso("Sesión iniciada", "Bienvenido de nuevo, " + correo + ".",
    [{ texto: "Cerrar" }, { texto: "Ver catálogo", href: "catalogo.html" }]);
});
document.querySelectorAll("[data-social]").forEach((btn) => {
  btn.addEventListener("click", () => aviso("Conectando con " + btn.dataset.social,
    "En la tienda real se abriría la ventana de " + btn.dataset.social + " para entrar."));
});

/* ---------- 9. Registro ---------- */
const regForm = $("#registro-form");
if (regForm) {
  const pass = $("#reg-pass"), pass2 = $("#reg-pass2");
  const barra = $("#fuerza-barra"), textoFuerza = $("#fuerza-texto");
  const comprobarIguales = () => pass2.setCustomValidity(pass2.value && pass2.value !== pass.value ? "distintas" : "");
  pass.addEventListener("input", () => {
    const v = pass.value;
    let puntos = 0;
    if (v.length >= 8) puntos++;
    if (/[A-Z]/.test(v) && /[a-z]/.test(v)) puntos++;
    if (/\d/.test(v)) puntos++;
    if (/[^A-Za-z0-9]/.test(v)) puntos++;
    const niveles = [["Mínimo 8 caracteres.", "bg-danger"], ["Débil", "bg-danger"], ["Normal", "bg-warning"], ["Buena", "bg-info"], ["Muy segura", "bg-success"]];
    barra.style.width = puntos * 25 + "%";
    barra.className = "progress-bar " + niveles[puntos][1];
    barra.parentElement.setAttribute("aria-valuenow", String(puntos * 25));
    textoFuerza.textContent = niveles[puntos][0];
    comprobarIguales();
  });
  pass2.addEventListener("input", comprobarIguales);

  validar(regForm, (form) => {
    const nombre = form.nombre.value;
    form.reset();
    barra.style.width = "0%";
    textoFuerza.textContent = "Mínimo 8 caracteres.";
    aviso("¡Cuenta creada!", "Hola, " + nombre + ". Ya tienes un 10% de descuento en tu primera compra.",
      [{ texto: "Cerrar" }, { texto: "Iniciar sesión", href: "login.html" }]);
  });
}

/* ---------- 10. Pago ---------- */
const pagoForm = $("#pago-form");
if (pagoForm && hayJuegos) {
  // ?demo añade dos juegos de ejemplo (sirve para enseñar la página con el carrito lleno)
  if (new URLSearchParams(location.search).has("demo") && !leerCarrito().length) {
    guardarCarrito([{ id: "chronos-odyssey", fisica: true, cantidad: 1 }, { id: "mystic-garden", fisica: false, cantidad: 2 }]);
  }
  let descuento = 0;
  const lista = $("#lista-pedido");

  const li = (clase, ...hijos) => { const e = document.createElement("li"); e.className = "list-group-item " + clase; e.append(...hijos); return e; };
  const span = (txt, clase = "") => { const e = document.createElement("span"); e.className = clase; e.textContent = txt; return e; };

  function pintarPedido() {
    const carrito = leerCarrito();
    const vacio = carrito.length === 0;
    $("#carrito-vacio").hidden = !vacio;
    $("#btn-pagar").disabled = vacio;

    const hayFisica = carrito.some((l) => l.fisica);
    $("#bloque-envio").hidden = !hayFisica;
    document.querySelectorAll("[data-envio]").forEach((c) => { c.disabled = !hayFisica; });

    let subtotal = 0;
    const filas = carrito.map((l, i) => {
      const j = JUEGOS[l.id];
      const precio = (j.precio + (l.fisica ? 5 : 0)) * l.cantidad;
      subtotal += precio;
      const img = document.createElement("img");
      img.src = "assets/covers/" + l.id + ".svg"; img.alt = ""; img.width = 48; img.height = 64;
      const info = document.createElement("div");
      const h3 = document.createElement("h3"); h3.textContent = j.titulo;
      info.append(h3, span(l.cantidad + " × " + (l.fisica ? "Edición física" : "Clave digital"), "small text-body-secondary"));
      const quitar = document.createElement("button");
      quitar.type = "button"; quitar.className = "btn btn-sm btn-link text-danger p-0 ms-2";
      quitar.textContent = "Quitar"; quitar.setAttribute("aria-label", "Quitar " + j.titulo);
      quitar.addEventListener("click", () => { const c = leerCarrito(); c.splice(i, 1); guardarCarrito(c); pintarPedido(); });
      const izq = document.createElement("div"); izq.className = "order-item"; izq.append(img, info);
      const der = document.createElement("div"); der.className = "text-end"; der.append(span(euros(precio)), document.createElement("br"), quitar);
      return li("d-flex justify-content-between align-items-center", izq, der);
    });
    const envio = hayFisica && subtotal < 40 ? 3.99 : 0;
    const rebaja = subtotal * descuento;
    const total = subtotal - rebaja + envio;
    if (descuento) filas.push(li("d-flex justify-content-between text-success", span("Código PIXEL10"), span("−" + euros(rebaja))));
    if (hayFisica) filas.push(li("d-flex justify-content-between", span("Envío"), span(envio ? euros(envio) : "Gratis")));
    filas.push(li("d-flex justify-content-between total", span("Total"), span(euros(total), "fw-bold")));
    lista.replaceChildren(...filas);
    $("#btn-pagar").textContent = vacio ? "Carrito vacío" : "Pagar " + euros(total);
  }

  $("#cupon-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = $("#cupon").value.trim().toUpperCase() === "PIXEL10";
    descuento = ok ? 0.10 : 0;
    $("#cupon-texto").textContent = ok ? "✔ Descuento del 10% aplicado." : "Ese código no existe. Prueba con PIXEL10.";
    $("#cupon-texto").className = "form-text " + (ok ? "text-success" : "text-danger");
    pintarPedido();
  });

  // Mostrar u ocultar los campos de tarjeta según el método
  const metodos = document.querySelectorAll('input[name="metodo"]');
  const cambiarMetodo = () => {
    const m = pagoForm.querySelector('input[name="metodo"]:checked').value;
    const tarjeta = m === "tarjeta";
    $("#datos-tarjeta").hidden = !tarjeta;
    document.querySelectorAll("[data-tarjeta]").forEach((c) => { c.disabled = !tarjeta; });
    $("#aviso-externo").hidden = tarjeta;
    $("#metodo-nombre").textContent = m === "paypal" ? "PayPal" : "Bizum";
  };
  metodos.forEach((r) => r.addEventListener("change", cambiarMetodo));
  cambiarMetodo();
  pintarPedido();

  validar(pagoForm, (form) => {
    const pedido = "PV-" + Math.floor(100000 + Math.random() * 900000);
    const correo = $("#pago-email").value;
    guardarCarrito([]);
    form.reset();
    cambiarMetodo();
    pintarPedido();
    aviso("¡Compra realizada!", "Pedido " + pedido + ". Te hemos enviado las claves y el recibo a " + correo + ".",
      [{ texto: "Volver a la tienda", href: "index.html" }]);
  });
}
