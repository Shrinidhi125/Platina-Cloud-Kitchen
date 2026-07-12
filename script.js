/* ---------------- DATA ---------------- */
const FOODS = [
  {
    id: 1,
    name: "Chettinad Pepper Bowl",
    cat: "Bowls",
    cuisine: "South Indian",
    veg: false,
    price: 289,
    rating: 4.6,
    emoji: "🍛",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Chicken_Chettinad.jpg?width=520",
  },
  {
    id: 2,
    name: "Millet Khichdi Bowl",
    cat: "Bowls",
    cuisine: "South Indian",
    veg: true,
    price: 219,
    rating: 4.4,
    emoji: "🥣",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Khichdi_with_ghee.jpg?width=520",
  },
  {
    id: 3,
    name: "Tandoori Mushroom Skewers",
    cat: "Starters",
    cuisine: "North Indian",
    veg: true,
    price: 199,
    rating: 4.3,
    emoji: "🍢",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Tandoori_Paneer_Tikka.jpg?width=520",
  },
  {
    id: 4,
    name: "Chicken 65",
    cat: "Starters",
    cuisine: "South Indian",
    veg: false,
    price: 249,
    rating: 4.7,
    emoji: "🍗",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Chicken_65_%28Dish%29.jpg?width=520",
  },
  {
    id: 5,
    name: "Butter Paneer Curry",
    cat: "Curries",
    cuisine: "North Indian",
    veg: true,
    price: 259,
    rating: 4.5,
    emoji: "🍲",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Paneer_Butter_Masala.jpg?width=520",
  },
  {
    id: 6,
    name: "Malabar Fish Curry",
    cat: "Curries",
    cuisine: "South Indian",
    veg: false,
    price: 319,
    rating: 4.6,
    emoji: "🐟",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Malabari_Fish_Curry_%28Rawas%29.JPG?width=520",
  },
  {
    id: 7,
    name: "Truffle Mushroom Risotto",
    cat: "Bowls",
    cuisine: "Italian",
    veg: true,
    price: 349,
    rating: 4.5,
    emoji: "🍚",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Risotto_ai_funghi_porcini.JPG?width=520",
  },
  {
    id: 8,
    name: "Basil Pesto Penne",
    cat: "Bowls",
    cuisine: "Italian",
    veg: true,
    price: 279,
    rating: 4.2,
    emoji: "🍝",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Basil_pesto_pasta.jpg?width=520",
  },
  {
    id: 9,
    name: "Korean Fried Chicken",
    cat: "Starters",
    cuisine: "Asian",
    veg: false,
    price: 299,
    rating: 4.8,
    emoji: "🍤",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Korean_fried_chicken_3_banban.jpg?width=520",
  },
  {
    id: 10,
    name: "Dan Dan Noodles",
    cat: "Bowls",
    cuisine: "Asian",
    veg: true,
    price: 239,
    rating: 4.3,
    emoji: "🍜",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Dan_dan_mian%2C_dan_dan_noodles%2C_makaron_dandan.jpg?width=520",
  },
  {
    id: 11,
    name: "Cold Brew Tiramisu",
    cat: "Desserts",
    cuisine: "Italian",
    veg: true,
    price: 169,
    rating: 4.7,
    emoji: "🍰",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Tiramisu_dessert.jpg?width=520",
  },
  {
    id: 12,
    name: "Belgian Dark Brownie",
    cat: "Desserts",
    cuisine: "Continental",
    veg: true,
    price: 149,
    rating: 4.6,
    emoji: "🍫",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Chocolatebrownie.JPG?width=520",
  },
  {
    id: 13,
    name: "Mango Lassi",
    cat: "Drinks",
    cuisine: "South Indian",
    veg: true,
    price: 99,
    rating: 4.4,
    emoji: "🥭",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Mango_Lassi_made_out_of_Mango_pulp_and_Milk.JPG?width=520",
  },
  {
    id: 14,
    name: "Iced Filter Coffee",
    cat: "Drinks",
    cuisine: "South Indian",
    veg: true,
    price: 89,
    rating: 4.5,
    emoji: "☕",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/South_Indian_filter_coffee.JPG?width=520",
  },
  {
    id: 15,
    name: "Grilled Lemon Chicken",
    cat: "Curries",
    cuisine: "Continental",
    veg: false,
    price: 329,
    rating: 4.5,
    emoji: "🍋",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Grilled_Chicken_Breasts_%2828905381261%29.jpg?width=520",
  },
  {
    id: 16,
    name: "Peri Peri Fries Bowl",
    cat: "Bowls",
    cuisine: "Continental",
    veg: true,
    price: 159,
    rating: 4.1,
    emoji: "🍟",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/French_Fries.JPG?width=520",
  },
];
const STAGES = ["Placed", "Preparing", "Out for delivery", "Delivered"];

/* ---------------- STATE ---------------- */
let state = {
  user: null,
  cart: {}, // {foodId: qty}
  orders: [], // {id, items:[{food,qty}], total, stage, payMethod}
  filters: { category: "all", cuisine: "all", diet: null, sort: "default" },
  selectedPay: null,
  authTab: "login",
  page: "menu",
};

/* ---------------- HELPERS ---------------- */
function rupee(n) {
  return "₹" + n.toLocaleString("en-IN");
}
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
}
function cartCount() {
  return Object.values(state.cart).reduce((a, b) => a + b, 0);
}
function cartItemsDetailed() {
  return Object.entries(state.cart).map(([id, qty]) => ({
    food: FOODS.find((f) => f.id == id),
    qty,
  }));
}
function cartSubtotal() {
  return cartItemsDetailed().reduce((sum, i) => sum + i.food.price * i.qty, 0);
}

/* ---------------- AUTH ---------------- */
function openAuth(tab) {
  state.authTab = tab;
  document.getElementById("authModal").classList.remove("hidden");
  switchAuthTab(tab);
}
function closeAuth() {
  document.getElementById("authModal").classList.add("hidden");
}
function switchAuthTab(tab) {
  state.authTab = tab;
  document
    .getElementById("tabLogin")
    .classList.toggle("active", tab === "login");
  document
    .getElementById("tabRegister")
    .classList.toggle("active", tab === "register");
  document
    .getElementById("loginForm")
    .classList.toggle("hidden", tab !== "login");
  document
    .getElementById("registerForm")
    .classList.toggle("hidden", tab !== "register");
  document.getElementById("loginErr").textContent = "";
  document.getElementById("regErr").textContent = "";
}
function doLogin() {
  const email = document.getElementById("loginEmail").value.trim();
  const pass = document.getElementById("loginPass").value;
  if (!email || !pass) {
    document.getElementById("loginErr").textContent =
      "Enter your email/phone and password.";
    return;
  }
  state.user = { name: email.split("@")[0] || "Guest", email };
  closeAuth();
  enterApp();
  toast("Logged in. Welcome back!");
}
function doRegister() {
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const pass = document.getElementById("regPass").value;
  if (!name || !email || pass.length < 6) {
    document.getElementById("regErr").textContent =
      "Fill all fields — password needs 6+ characters.";
    return;
  }
  state.user = { name, email };
  closeAuth();
  enterApp();
  toast("Account created. You're in!");
}
function doLogout() {
  state.user = null;
  document.getElementById("view-app").classList.add("hidden");
  document.getElementById("view-landing").classList.remove("hidden");
}
function enterApp() {
  document.getElementById("view-landing").classList.add("hidden");
  document.getElementById("view-app").classList.remove("hidden");
  document.getElementById("userNameChip").textContent = state.user.name;
  document.getElementById("avatarLetter").textContent =
    state.user.name[0].toUpperCase();
  document.getElementById("profName").textContent = state.user.name;
  document.getElementById("profEmail").textContent = state.user.email;
  setPage("menu");
  renderFood();
}

/* ---------------- NAVIGATION ---------------- */
function setPage(page) {
  state.page = page;
  ["menu", "cart", "checkout", "orders", "profile"].forEach((p) => {
    document.getElementById("page-" + p).classList.toggle("hidden", p !== page);
  });
  ["Menu", "Cart", "Orders", "Profile"].forEach((n) => {
    document.getElementById("nav" + n)?.classList.remove("active");
  });
  const map = {
    menu: "navMenu",
    cart: "navCart",
    checkout: "navCart",
    orders: "navOrders",
    profile: "navProfile",
  };
  document.getElementById(map[page])?.classList.add("active");

  const activeEl = document.getElementById("page-" + page);
  activeEl.style.animation = "none";
  void activeEl.offsetWidth;
  activeEl.style.animation = "fadeUp .45s cubic-bezier(.19,1,.22,1) both";

  if (page === "cart") renderCart();
  if (page === "checkout") renderCheckout();
  if (page === "orders") renderOrders();
  if (page === "profile")
    document.getElementById("profOrders").textContent = state.orders.length;
}

/* ---------------- MENU / FILTERS ---------------- */
function toggleDiet(kind) {
  state.filters.diet = state.filters.diet === kind ? null : kind;
  document
    .getElementById("fVeg")
    .classList.toggle("active", state.filters.diet === "veg");
  document
    .getElementById("fNonveg")
    .classList.toggle("active", state.filters.diet === "nonveg");
  renderFood();
}
function renderFood() {
  state.filters.category = document.getElementById("fCategory").value;
  state.filters.cuisine = document.getElementById("fCuisine").value;
  state.filters.sort = document.getElementById("fSort").value;

  let items = FOODS.filter((f) => {
    if (state.filters.category !== "all" && f.cat !== state.filters.category)
      return false;
    if (state.filters.cuisine !== "all" && f.cuisine !== state.filters.cuisine)
      return false;
    if (state.filters.diet === "veg" && !f.veg) return false;
    if (state.filters.diet === "nonveg" && f.veg) return false;
    return true;
  });
  if (state.filters.sort === "priceAsc")
    items.sort((a, b) => a.price - b.price);
  if (state.filters.sort === "priceDesc")
    items.sort((a, b) => b.price - a.price);
  if (state.filters.sort === "rating")
    items.sort((a, b) => b.rating - a.rating);

  const grid = document.getElementById("foodGrid");
  if (items.length === 0) {
    grid.innerHTML = `<div class="empty" style="grid-column:1/-1;"><div class="big">🔍</div>No dishes match those filters.</div>`;
    return;
  }
  grid.innerHTML = items
    .map((f, idx) => {
      const qty = state.cart[f.id] || 0;
      const delay = Math.min(idx * 0.04, 0.3).toFixed(2);
      return `
    <div class="food-card reveal" style="animation-delay:${delay}s;">
      <div class="food-thumb">
        <img src="${f.img}" alt="${f.name}" loading="lazy"
             onerror="this.style.display='none'; this.parentElement.style.background='linear-gradient(150deg, ${f.veg ? "rgba(111,163,125,.18)" : "rgba(166,68,42,.2)"}, #171008)'; this.parentElement.insertAdjacentHTML('afterbegin','&lt;span style=\\'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:38px;z-index:1;\\'&gt;${f.emoji}&lt;/span&gt;');">
        <span class="cuisine-tag">${f.cuisine}</span>
        <span class="rating-tag">★ ${f.rating}</span>
      </div>
      <div class="food-body">
        <div class="food-top">
          <div class="food-name">${f.name}</div>
          <div class="veg-dot ${f.veg ? "" : "non"}"><i></i></div>
        </div>
        <div class="food-meta">${f.cat}</div>
        <div class="food-bottom">
          <div class="food-price">${rupee(f.price)}</div>
          ${
            qty === 0
              ? `<button class="add-btn" onclick="addToCart(${f.id})">Add</button>`
              : `<div class="qty-stepper">
                 <button onclick="changeQty(${f.id},-1)">−</button>
                 <span>${qty}</span>
                 <button onclick="changeQty(${f.id},1)">+</button>
               </div>`
          }
        </div>
      </div>
    </div>`;
    })
    .join("");
}

/* ---------------- CART ---------------- */
function addToCart(id) {
  state.cart[id] = (state.cart[id] || 0) + 1;
  refreshCartUI();
  renderFood();
  toast("Added to cart");
}
function changeQty(id, delta) {
  const newQty = (state.cart[id] || 0) + delta;
  if (newQty <= 0) delete state.cart[id];
  else state.cart[id] = newQty;
  refreshCartUI();
  renderFood();
  if (state.page === "cart") renderCart();
}
function removeFromCart(id) {
  delete state.cart[id];
  refreshCartUI();
  renderFood();
  renderCart();
  toast("Removed from cart");
}
function refreshCartUI() {
  const count = cartCount();
  const badge = document.getElementById("cartBadge");
  badge.textContent = count;
  badge.classList.toggle("hidden", count === 0);
}
function renderCart() {
  const items = cartItemsDetailed();
  document
    .getElementById("cartEmpty")
    .classList.toggle("hidden", items.length > 0);
  document
    .getElementById("cartFull")
    .classList.toggle("hidden", items.length === 0);
  if (items.length === 0) return;

  document.getElementById("cartList").innerHTML = items
    .map(
      (i) => `
    <div class="cart-row">
      <div class="cart-thumb">
        <img src="${i.food.img}" alt="${i.food.name}" loading="lazy"
             onerror="this.style.display='none'; this.parentElement.style.display='flex'; this.parentElement.style.alignItems='center'; this.parentElement.style.justifyContent='center'; this.parentElement.style.fontSize='22px'; this.parentElement.textContent='${i.food.emoji}';">
      </div>
      <div class="cart-info">
        <div class="n">${i.food.name}</div>
        <div class="p">${rupee(i.food.price)} each</div>
      </div>
      <div class="qty-stepper">
        <button onclick="changeQty(${i.food.id},-1)">−</button>
        <span>${i.qty}</span>
        <button onclick="changeQty(${i.food.id},1)">+</button>
      </div>
      <div style="width:70px;text-align:right;font-family:var(--mono);font-weight:700;color:var(--gold-soft);">${rupee(i.food.price * i.qty)}</div>
      <button class="cart-del" onclick="removeFromCart(${i.food.id})" title="Remove">🗑</button>
    </div>
  `,
    )
    .join("");

  const subtotal = cartSubtotal();
  const delivery = subtotal > 0 ? 40 : 0;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + delivery + tax;
  document.getElementById("sumSubtotal").textContent = rupee(subtotal);
  document.getElementById("sumDelivery").textContent = rupee(delivery);
  document.getElementById("sumTax").textContent = rupee(tax);
  document.getElementById("sumTotal").textContent = rupee(total);
}

/* ---------------- CHECKOUT / PAYMENT ---------------- */
function renderCheckout() {
  const subtotal = cartSubtotal();
  const delivery = subtotal > 0 ? 40 : 0;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + delivery + tax;
  document.getElementById("checkoutTotal").textContent = rupee(total);
  state.selectedPay = null;
  document
    .querySelectorAll(".pay-opt")
    .forEach((el) => el.classList.remove("selected"));
  document
    .querySelectorAll('input[name="pay"]')
    .forEach((el) => (el.checked = false));
  document.getElementById("placeOrderBtn").disabled = true;
}
function selectPay(val) {
  state.selectedPay = val;
  document.querySelectorAll(".pay-opt").forEach((el) => {
    el.classList.toggle("selected", el.dataset.val === val);
  });
  document.getElementById("placeOrderBtn").disabled = false;
}
function placeOrder() {
  const items = cartItemsDetailed();
  if (items.length === 0) return;
  const subtotal = cartSubtotal();
  const delivery = 40;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + delivery + tax;
  const order = {
    id: "PL-" + Math.floor(2000 + Math.random() * 8000),
    items,
    total,
    payMethod: state.selectedPay,
    stage: 0,
    placedAt: new Date(),
  };
  state.orders.unshift(order);
  state.cart = {};
  refreshCartUI();
  renderFood();
  toast("Order placed! Track it under Order tracking.");
  setPage("orders");

  // simulate kitchen progress
  simulateOrderProgress(order.id);
}
function simulateOrderProgress(orderId) {
  const delays = [4000, 5000, 6000];
  delays.forEach((d, idx) => {
    setTimeout(
      () => {
        const o = state.orders.find((o) => o.id === orderId);
        if (o && o.stage < idx + 1) {
          o.stage = idx + 1;
          if (state.page === "orders") renderOrders();
          if (o.stage === STAGES.length - 1) {
            toast(`Order ${orderId} delivered!`);
          }
        }
      },
      delays.slice(0, idx + 1).reduce((a, b) => a + b, 0),
    );
  });
}

/* ---------------- ORDER TRACKING ---------------- */
function renderOrders() {
  document
    .getElementById("ordersEmpty")
    .classList.toggle("hidden", state.orders.length > 0);
  const list = document.getElementById("ordersList");
  if (state.orders.length === 0) {
    list.innerHTML = "";
    return;
  }

  const pillClass = [
    "pill-placed",
    "pill-preparing",
    "pill-out",
    "pill-delivered",
  ];
  list.innerHTML = state.orders
    .map((o) => {
      const itemsText = o.items
        .map((i) => `${i.qty}× ${i.food.name}`)
        .join(", ");
      const rail = STAGES.map(
        (s, idx) => `
      <div class="rail-step ${idx <= o.stage ? "done" : ""}">
        <div class="rail-line ${idx <= o.stage ? "done" : ""}"></div>
        <div class="circle">${idx <= o.stage ? "✓" : idx + 1}</div>
        <div class="lbl">${s}</div>
      </div>
    `,
      ).join("");
      return `
    <div class="order-card">
      <div class="order-top">
        <span class="order-id">#${o.id}</span>
        <span class="order-status-pill ${pillClass[o.stage]}">${STAGES[o.stage]}</span>
      </div>
      <div class="rail">${rail}</div>
      <div class="order-items-list">${itemsText}</div>
      <div class="order-foot">
        <span style="font-size:12px;color:var(--muted);">Paid via ${o.payMethod ? o.payMethod.toUpperCase() : "—"}</span>
        <span class="order-total">${rupee(o.total)}</span>
      </div>
    </div>`;
    })
    .join("");
}

/* ---------------- INIT ---------------- */
refreshCartUI();
