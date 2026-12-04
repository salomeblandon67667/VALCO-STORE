const products = {

  women: [

    {
      id: "w1",
      name: "Lip Gloss Rose Glow",
      category: "Labiales",
      price: 32000,
      tag: "MÁS VENDIDO",
      image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=85"
    },

    {
      id: "w2",
      name: "Máscara de pestañas Volume",
      category: "Pestañinas",
      price: 28000,
      tag: "FAVORITO",
      image: "https://images.unsplash.com/photo-1631214540242-4a7f2f6b5a2c?auto=format&fit=crop&w=700&q=85"
    },

    {
      id: "w3",
      name: "Serum facial hidratante",
      category: "Skincare",
      price: 59000,
      tag: "NUEVO",
      image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85"
    },

    {
      id: "w4",
      name: "Perfume Bloom",
      category: "Perfumes",
      price: 89000,
      tag: "DESTACADO",
      image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=85"
    },

    {
      id: "w5",
      name: "Paleta de sombras Nude",
      category: "Maquillaje",
      price: 65000,
      tag: "TOP",
      image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=700&q=85"
    },

    {
      id: "w6",
      name: "Set de brochas Soft",
      category: "Accesorios",
      price: 48000,
      tag: "ESENCIAL",
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=85"
    },

    {
      id: "w7",
      name: "Bálsamo labial Pink",
      category: "Labiales",
      price: 22000,
      tag: "NUEVO",
      image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=85"
    },

    {
      id: "w8",
      name: "Crema facial Glow",
      category: "Skincare",
      price: 54000,
      tag: "CUIDADO",
      image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=85"
    }

  ],

  men: [

    {
      id: "m1",
      name: "Control inalámbrico Pro",
      category: "Controles",
      price: 189000,
      tag: "MÁS VENDIDO",
      image: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=700&q=85"
    },

    {
      id: "m2",
      name: "Audífonos Gamer RGB",
      category: "Audífonos gamer",
      price: 159000,
      tag: "FAVORITO",
      image: "https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=700&q=85"
    },

    {
      id: "m3",
      name: "Consola portátil",
      category: "Consolas",
      price: 429000,
      tag: "DESTACADO",
      image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=700&q=85"
    },

    {
      id: "m4",
      name: "Videojuego aventura",
      category: "Videojuegos",
      price: 199000,
      tag: "NUEVO",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=700&q=85"
    },

    {
      id: "m5",
      name: "Teclado mecánico RGB",
      category: "Accesorios",
      price: 219000,
      tag: "TOP",
      image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=85"
    },

    {
      id: "m6",
      name: "Mouse gamer precisión",
      category: "Accesorios",
      price: 99000,
      tag: "ESENCIAL",
      image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=700&q=85"
    },

    {
      id: "m7",
      name: "Headset inalámbrico",
      category: "Audífonos gamer",
      price: 179000,
      tag: "NUEVO",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85"
    },

    {
      id: "m8",
      name: "Mando edición especial",
      category: "Controles",
      price: 205000,
      tag: "COLECCIÓN",
      image: "https://images.unsplash.com/photo-1603481546238-487240415921?auto=format&fit=crop&w=700&q=85"
    }

  ]

};


// ESTADO DE LA TIENDA

const state = {
  section: "women",
  cart: loadCart(),
  search: "",
  category: "all",
  sort: "featured"
};


// FUNCIONES GENERALES

const $ = id => document.getElementById(id);

const money = value =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(value);


function loadCart() {

  try {

    return JSON.parse(
      localStorage.getItem("valcoCart")
    ) || [];

  } catch {

    return [];

  }

}


function saveCart() {

  localStorage.setItem(
    "valcoCart",
    JSON.stringify(state.cart)
  );

}


function currentProducts() {

  return products[state.section];

}


function allProducts() {

  return [
    ...products.women,
    ...products.men
  ];

}


// CATEGORÍAS

function categories() {

  return state.section === "women"

    ? [
        "Maquillaje",
        "Labiales",
        "Pestañinas",
        "Skincare",
        "Perfumes",
        "Accesorios"
      ]

    : [
        "Consolas",
        "Videojuegos",
        "Controles",
        "Audífonos gamer",
        "Accesorios"
      ];

}


function categoryIcon(category) {

  const icons = {

    "Maquillaje": "✦",
    "Labiales": "♡",
    "Pestañinas": "◉",
    "Skincare": "❀",
    "Perfumes": "♧",
    "Accesorios": "✧",
    "Consolas": "▣",
    "Videojuegos": "🎮",
    "Controles": "⌘",
    "Audífonos gamer": "♫"

  };

  return icons[category] || "✧";

}


// MOSTRAR CATEGORÍAS

function renderCategories() {

  $("categoryList").innerHTML = categories()

    .map(category => `

      <button
        class="category-tile"
        data-category="${category}"
      >

        <span class="category-icon">
          ${categoryIcon(category)}
        </span>

        <strong>${category}</strong>

        <small>Explorar colección</small>

      </button>

    `).join("");


  $("categoryFilter").innerHTML =

    '<option value="all">Todas las categorías</option>' +

    categories().map(category => `

      <option value="${category}">
        ${category}
      </option>

    `).join("");

}


// TARJETAS DE PRODUCTOS

function productCard(product) {

  return `

    <article class="product-card">

      <div class="product-image">

        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.src='https://placehold.co/600x700/f4edf0/74636c?text=VALCO+STORE'"
        >

        <span class="product-tag">
          ${product.tag}
        </span>

        <button
          class="quick-add"
          data-add="${product.id}"
        >
          AÑADIR AL CARRITO +
        </button>

      </div>

      <div class="product-info">

        <span class="product-category">
          ${product.category}
        </span>

        <h3>${product.name}</h3>

        <span class="product-price">
          ${money(product.price)}
        </span>

      </div>

    </article>

  `;

}


// MOSTRAR PRODUCTOS

function renderProducts() {

  let list = currentProducts().filter(product =>

    (
      state.category === "all" ||
      product.category === state.category
    )

    &&

    (
      `${product.name} ${product.category}`
    ).toLowerCase().includes(
      state.search.toLowerCase()
    )

  );


  if (state.sort === "low") {

    list.sort((a, b) => a.price - b.price);

  }

  if (state.sort === "high") {

    list.sort((a, b) => b.price - a.price);

  }


  $("featuredGrid").innerHTML =

    currentProducts()
      .slice(0, 4)
      .map(productCard)
      .join("");


  $("catalogGrid").innerHTML =

    list.map(productCard).join("");


  $("resultsCount").textContent =

    `${list.length} productos disponibles`;


  $("emptyState").hidden = list.length !== 0;

}


// CAMBIAR ENTRE MUJERES Y HOMBRES

function setSection(section) {

  state.section = section;

  state.category = "all";

  state.search = "";

  $("searchInput").value = "";

  $("categoryFilter").value = "all";


  document.body.dataset.theme = section;


  document.querySelectorAll(".nav-link").forEach(button => {

    button.classList.toggle(
      "active",
      button.dataset.section === section
    );

  });


  const women = section === "women";


  $("heroEyebrow").textContent = women

    ? "NUEVA TEMPORADA · MUJER"

    : "NUEVA TEMPORADA · HOMBRE";


  $("heroTitle").innerHTML = women

    ? "Tu belleza,<br><em>tu esencia.</em>"

    : "Tu mundo,<br><em>tus reglas.</em>";


  $("heroText").textContent = women

    ? "Pequeños detalles que hacen brillar tu mejor versión. Descubre tus nuevos favoritos."

    : "Tecnología, diversión y accesorios para llevar cada partida al siguiente nivel.";


  $("heroButton").textContent = women

    ? "EXPLORAR COLECCIÓN →"

    : "DESCUBRIR TECNOLOGÍA →";


  $("heroImage").style.backgroundImage = women

    ? 'linear-gradient(90deg,var(--accent-soft) 0%,transparent 25%),url("https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1200&q=85")'

    : 'linear-gradient(90deg,var(--accent-soft) 0%,transparent 25%),url("https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=1200&q=85")';


  $("promoTitle").innerHTML = women

    ? "Un toque de color.<br>Una nueva actitud."

    : "Sube de nivel.<br>Juega a tu manera.";


  $("promoText").textContent = women

    ? "Tu rutina favorita empieza con los detalles."

    : "Equípate con tecnología que acompaña tu ritmo.";


  renderCategories();

  renderProducts();

}


// AGREGAR PRODUCTOS AL CARRITO

function addToCart(id) {

  const product = allProducts().find(
    item => item.id === id
  );

  if (!product) return;


  const found = state.cart.find(
    item => item.id === id
  );


  if (found) {

    found.qty++;

  } else {

    state.cart.push({
      ...product,
      qty: 1
    });

  }


  saveCart();

  renderCart();

  showToast(
    `${product.name} agregado al carrito`
  );

}


// MODIFICAR CANTIDADES

function changeQty(id, delta) {

  const item = state.cart.find(
    product => product.id === id
  );

  if (!item) return;


  item.qty += delta;


  if (item.qty <= 0) {

    state.cart = state.cart.filter(
      product => product.id !== id
    );

  }


  saveCart();

  renderCart();

}


// MOSTRAR CARRITO

function renderCart() {

  const count = state.cart.reduce(
    (sum, product) => sum + product.qty,
    0
  );


  const subtotal = state.cart.reduce(
    (sum, product) =>
      sum + product.price * product.qty,
    0
  );


  $("cartCount").textContent = count;

  $("drawerCount").textContent = `(${count})`;

  $("cartSubtotal").textContent = money(subtotal);


  $("cartItems").innerHTML = state.cart.length

    ? state.cart.map(product => `

        <div class="cart-line">

          <img
            src="${product.image}"
            alt="${product.name}"
          >

          <div>

            <h4>${product.name}</h4>

            <p>${money(product.price)}</p>

            <div class="quantity">

              <button
                data-qty="${product.id}"
                data-delta="-1"
              >
                −
              </button>

              <span>${product.qty}</span>

              <button
                data-qty="${product.id}"
                data-delta="1"
              >
                +
              </button>

            </div>

          </div>

          <button
            class="remove-item"
            data-remove="${product.id}"
            aria-label="Eliminar producto"
          >
            ×
          </button>

        </div>

      `).join("")

    : `

        <div class="cart-empty">

          Tu carrito está esperando algo especial.

          <br><br>

          Agrega tus productos favoritos.

        </div>

      `;

}


// ABRIR Y CERRAR CARRITO

function openCart() {

  $("cartDrawer").classList.add("open");

  $("overlay").classList.add("show");

  $("cartDrawer").setAttribute(
    "aria-hidden",
    "false"
  );

}


function closeCart() {

  $("cartDrawer").classList.remove("open");

  $("overlay").classList.remove("show");

  $("cartDrawer").setAttribute(
    "aria-hidden",
    "true"
  );

}


// MENSAJE DE CONFIRMACIÓN

function showToast(message) {

  const toast = $("toast");

  toast.textContent = message;

  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {

    toast.classList.remove("show");

  }, 2200);

}


// SIMULADOR DE PREDICCIÓN DE VENTAS

function setupForecast() {

  const vals = [1, 2, 3].map(number =>

    Math.max(
      0,
      Number($(`week${number}`).value) || 0
    )

  );


  const price = Math.max(
    0,
    Number($("unitPrice").value) || 0
  );


  // Cálculo de tendencia promedio

  const trend = (

    (vals[1] - vals[0]) +
    (vals[2] - vals[1])

  ) / 2;


  // Unidades estimadas para la próxima semana

  const estimate = Math.max(
    0,
    Math.round(vals[2] + trend)
  );


  // Mostrar resultados

  $("forecastUnits").textContent =
    estimate.toLocaleString("es-CO");


  $("forecastRevenue").textContent =
    money(estimate * price);


  // Dibujar gráfica

  drawChart(vals, estimate);

}


// GRÁFICA DE VENTAS

function drawChart(vals, estimate) {

  const canvas = $("salesChart");

  const rect = canvas.getBoundingClientRect();

  const dpr = window.devicePixelRatio || 1;


  canvas.width = Math.max(300, rect.width) * dpr;

  canvas.height = 210 * dpr;


  const ctx = canvas.getContext("2d");

  ctx.scale(dpr, dpr);


  const w = canvas.width / dpr;

  const h = 210;


  const pad = {
    l: 32,
    r: 12,
    t: 15,
    b: 30
  };


  const max = Math.max(
    10,
    ...vals,
    estimate
  ) * 1.25;


  const points = [...vals, estimate];

  const labels = [
    "Semana 1",
    "Semana 2",
    "Semana 3",
    "Próxima"
  ];


  const x = i =>
    pad.l + i * (w - pad.l - pad.r) / 3;


  const y = value =>
    h - pad.b -
    (value / max) * (h - pad.t - pad.b);


  ctx.clearRect(0, 0, w, h);

  ctx.font = "10px DM Sans";

  ctx.textAlign = "right";

  ctx.fillStyle = "#968d92";


  // Líneas de referencia

  for (let i = 0; i < 4; i++) {

    const yy = y(max * i / 3);

    ctx.strokeStyle = "#eee9ec";

    ctx.beginPath();

    ctx.moveTo(pad.l, yy);

    ctx.lineTo(w - pad.r, yy);

    ctx.stroke();


    ctx.fillText(
      Math.round(max * i / 3),
      pad.l - 8,
      yy + 3
    );

  }


  // Nombres de las semanas

  ctx.textAlign = "center";

  labels.forEach((label, i) => {

    ctx.fillStyle = "#8b8288";

    ctx.fillText(
      label,
      x(i),
      h - 8
    );

  });


  // Ventas reales

  ctx.beginPath();

  vals.forEach((value, i) => {

    if (i) {

      ctx.lineTo(x(i), y(value));

    } else {

      ctx.moveTo(x(i), y(value));

    }

  });


  ctx.strokeStyle = "#8d858a";

  ctx.lineWidth = 2;

  ctx.stroke();


  // Predicción

  ctx.setLineDash([5, 4]);

  ctx.beginPath();

  ctx.moveTo(x(2), y(vals[2]));

  ctx.lineTo(x(3), y(estimate));

  ctx.strokeStyle = getComputedStyle(document.body)
    .getPropertyValue("--accent-dark");

  ctx.stroke();

  ctx.setLineDash([]);


  // Puntos de la gráfica

  points.forEach((value, i) => {

    ctx.beginPath();

    ctx.arc(
      x(i),
      y(value),
      4,
      0,
      Math.PI * 2
    );

    ctx.fillStyle = i === 3

      ? getComputedStyle(document.body)
          .getPropertyValue("--accent-dark")

      : "#8d858a";

    ctx.fill();

  });

}


// EVENTOS DE LA TIENDA

document.addEventListener("click", event => {

  const add = event.target.closest("[data-add]");

  if (add) {

    addToCart(add.dataset.add);

  }


  const category = event.target.closest("[data-category]");

  if (category) {

    state.category = category.dataset.category;

    $("categoryFilter").value = state.category;

    renderProducts();

    $("catalogo").scrollIntoView({
      behavior: "smooth"
    });

  }


  const qty = event.target.closest("[data-qty]");

  if (qty) {

    changeQty(
      qty.dataset.qty,
      Number(qty.dataset.delta)
    );

  }


  const remove = event.target.closest("[data-remove]");

  if (remove) {

    changeQty(
      remove.dataset.remove,
      -999
    );

  }

});


// NAVEGACIÓN

document.querySelectorAll(
  ".nav-link[data-section]"
).forEach(button => {

  button.addEventListener("click", () => {

    setSection(button.dataset.section);

  });

});


// BUSCADOR

$("searchInput").addEventListener("input", event => {

  state.search = event.target.value;

  renderProducts();

});


// FILTRO POR CATEGORÍA

$("categoryFilter").addEventListener("change", event => {

  state.category = event.target.value;

  renderProducts();

});


// ORDENAR PRODUCTOS

$("sortSelect").addEventListener("change", event => {

  state.sort = event.target.value;

  renderProducts();

});


// BOTONES DEL CARRITO

$("openCart").addEventListener(
  "click",
  openCart
);

$("closeCart").addEventListener(
  "click",
  closeCart
);

$("overlay").addEventListener(
  "click",
  closeCart
);


// MENÚ PARA CELULARES

$("mobileMenu").addEventListener("click", () => {

  $("mainNav").classList.toggle("open");

});

$("mainNav").addEventListener("click", event => {

  if (event.target.closest("a")) {

    $("mainNav").classList.remove("open");

  }

});


// SIMULADOR

$("calculateForecast").addEventListener(
  "click",
  setupForecast
);


// Actualizar cálculos al cambiar los datos

[
  "week1",
  "week2",
  "week3",
  "unitPrice"
].forEach(id => {

  $(id).addEventListener(
    "input",
    setupForecast
  );

});


// FINALIZAR COMPRA

$("checkoutButton").addEventListener("click", () => {

  $("checkoutMessage").textContent =

    state.cart.length

      ? "¡Gracias! Este es un prototipo: la pasarela de pago aún no está conectada."

      : "Agrega productos antes de continuar.";

});


// SUSCRIPCIÓN

$("newsletterForm").addEventListener("submit", event => {

  event.preventDefault();

  $("newsletterMessage").textContent =
    "¡Gracias por suscribirte a VALCO STORE!";

  event.target.reset();

});


// ACTUALIZAR GRÁFICA AL CAMBIAR EL TAMAÑO

window.addEventListener("resize", () => {

  clearTimeout(window.chartResize);

  window.chartResize = setTimeout(
    setupForecast,
    150
  );

});


// INICIAR TIENDA

setSection("women");

renderCart();

setupForecast();