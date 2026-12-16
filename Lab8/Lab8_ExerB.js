const cart = [];
const countEl = document.getElementById("cartCount");
const listEl = document.getElementById("cartList");
const totalEl = document.getElementById("cartTotal");
const toastEl = document.getElementById("cartToast");
const toastText = document.getElementById("toastText");
const toast = new bootstrap.Toast(toastEl);

document.querySelectorAll(".add-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.name;
    const price = Number(btn.dataset.price);
    cart.push({ name, price });

    countEl.textContent = cart.length;
    toastText.textContent = `${name} added to cart.`;
    toast.show();

    let total = 0;
    listEl.innerHTML = "";
    cart.forEach((item) => {
      total += item.price;
      listEl.innerHTML += `<li class="list-group-item d-flex justify-content-between"><span>${item.name}</span><span>RM ${item.price.toFixed(2)}</span></li>`;
    });
    totalEl.textContent = total.toFixed(2);
  });
});