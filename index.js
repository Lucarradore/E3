const pizzas = [
  {
    id: 1,
    nombre: "Mozzarella Pizza",
    precio: 500,
    ingredientes: ["Mozzarella", "Tomato", "Olives"],
    imagen: "./img/muzzarella.png",
  },
  {
    id: 2,
    nombre: "Onion Pizza",
    precio: 1500,
    ingredientes: ["Mozzarella", "Tomato", "Onion"],
    imagen: "./img/cebolla.png",
  },
  {
    id: 3,
    nombre: "Four Cheese Pizza",
    precio: 1380,
    ingredientes: ["Mozzarella", "Tomato", "Blue Cheese", "Parmesan", "Roquefort"],
    imagen: "./img/4quesos.png",
  },
  {
    id: 4,
    nombre: "Special Pizza",
    precio: 1000,
    ingredientes: ["Mozzarella", "Tomato", "Rúcula", "Ham"],
    imagen: "./img/especial.png",
  },
  {
    id: 5,
    nombre: "Pineapple Pizza",
    precio: 600,
    ingredientes: ["Mozzarella", "Tomato", "Pineapple"],
    imagen: "./img/anana.png",
  },
  {
    id: 6,
    nombre: "Olive Pizza",
    precio: 800,
    ingredientes: ["Mozzarella", "Tomato", "Olives"],
    imagen: "./img/aceituna.jfif",
  },
  {
    id: 7,
    nombre: "Napolitana Pizza",
    precio: 1100,
    ingredientes: ["Mozzarella", "Tomato", "Anchovies"],
    imagen: "./img/napolitana.jfif",
  },
  {
    id: 8,
    nombre: "Chicken Pizza",
    precio: 1200,
    ingredientes: ["Mozzarella", "Tomato", "Chicken"],
    imagen: "./img/pollo.jfif",
  },
  {
    id: 9,
    nombre: "Salami Pizza",
    precio: 1300,
    ingredientes: ["Mozzarella", "Tomato", "Salame"],
    imagen: "./img/salame.jfif",
  },
  {
    id: 10,
    nombre: "Mushroom Pizza",
    precio: 1400,
    ingredientes: ["Mozzarella", "Tomato", "Mushrooms"],
    imagen: "./img/champiñon.jfif",
  }
];

const input = document.getElementById("pizzaInput");
const resultContainer = document.getElementById("resultContainer");

/* 👉 Renderiza cards */
function renderPizzas(lista) {
  if (lista.length === 0) {
    resultContainer.innerHTML = `<p class="error">Not found 🍕</p>`;
    return;
  }

resultContainer.innerHTML = lista.map(pizza => `
  <div class="card">
    <img class="card-img" src="${pizza.imagen}" alt="${pizza.nombre}">
    <div class="card-content">
      <h3 class="card-title">${pizza.nombre}</h3>
      <p class="card-price">$${pizza.precio}</p>
      <p class="card-ingredients">
        <strong>Ingredientes:</strong> ${pizza.ingredientes.join(", ")}
      </p>
    </div>
  </div>
`).join("");
}

/* 👉 Mostrar TODAS al cargar */
renderPizzas(pizzas);

/* 👉 BÚSQUEDA EN TIEMPO REAL */
input.addEventListener("input", () => {
  const value = input.value.toLowerCase().trim();

  const filtered = pizzas.filter(pizza =>
    pizza.nombre.toLowerCase().includes(value) ||
    pizza.ingredientes.some(ing =>
      ing.toLowerCase().includes(value)
    )
  );

  renderPizzas(filtered);
});




