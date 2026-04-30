const statsDiv = document.getElementById("stats");

function renderStats() {
  const products = getProducts();

  const total = products.length;
  const purchased = products.filter((p) => p.purchased).length;
  const totalSum = products.reduce((sum, p) => {
    return sum + Number(p.price) * Number(p.quantity);
  }, 0);

statsDiv.innerHTML = `
  <div class="stat-card">🛒 Всего: ${total}</div>
  <div class="stat-card">✅ Куплено: ${purchased}</div>
  <div class="stat-card">❌ Не куплено: ${total - purchased}</div>
  <div class="stat-card">💰 Сумма: ${totalSum} ₸</div>
`;
}

renderStats();
