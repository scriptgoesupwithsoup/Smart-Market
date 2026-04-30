const form = document.getElementById("productForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const category = document.getElementById("category").value.trim();
  const quantity = document.getElementById("quantity").value;
  const price = document.getElementById("price").value;
  const date = document.getElementById("date").value;

  if (!name || !category || quantity <= 0 || price <= 0 || !date) {
    alert("Заполните все поля корректно!");
    return;
  }
  if (!name || !category || quantity <= 0 || price <= 0 || !date) {
  alert("Заполните все поля!");
  return;
  
} 
  const newProduct = {
    id: Date.now().toString(),
    name,
    category,
    quantity: Number(quantity),
    price: Number(price),
    date,
    purchased: false,
    image: getImageByCategory(category),
  };
  function getImageByCategory(category) {
  switch (category) {
    case "Молочные":
      return "img/milk.png";
    case "Овощи":
      return "img/vegetables.png";
    case "Фрукты":
      return "img/fruits.png";
    case "Мясо":
      return "img/meat.png";
    case "Напитки":
      return "img/drinks.png";
    case "Сладости":
      return "img/sweets.png";
    default:
      return "img/other.png";
  }
  
}
  const products = getProducts();
  products.push(newProduct);
  saveProducts(products);

  window.location.href = "index.html";
});