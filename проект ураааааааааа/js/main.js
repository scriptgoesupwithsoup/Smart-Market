const container = document.getElementById("productsContainer");

function renderProducts() {
  const products = getProducts();
  container.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "card";
    if (product.purchased) card.classList.add("purchased");

    card.innerHTML = `
      <img src="${product.image}" class="product-img">
      <h3>${product.name}</h3>
      <p>Категория: ${product.category}</p>
      <p>Цена за 1: ${product.price} ₸</p>
      <p>Количество: ${product.quantity}</p>
      <p><strong>Итого: ${product.price * product.quantity} ₸</strong></p>
      <p>Дата: ${product.date}</p>
      <label>
        <input type="checkbox" ${product.purchased ? "checked" : ""}>
        Куплено
      </label>
      <button class="delete-btn">Удалить</button>
    `;

    const checkbox = card.querySelector("input");
    checkbox.addEventListener("change", function () {
      product.purchased = checkbox.checked;
      saveProducts(products);
      renderProducts();
    });

    const deleteBtn = card.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", function () {
      if (confirm("Удалить товар?")) {
        const updated = products.filter((p) => p.id !== product.id);
        saveProducts(updated);
        renderProducts();
      }
    });

    container.appendChild(card);
  });
}

renderProducts();
