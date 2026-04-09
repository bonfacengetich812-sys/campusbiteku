let cart = [];
let total = 0;

function addToCart(name, price) {
  cart.push({name, price});
  total += price;

  displayCart();
}

function displayCart() {
  let list = document.getElementById("cart-items");
  list.innerHTML = "";

  cart.forEach(item => {
    let li = document.createElement("li");
    li.textContent = `${item.name} - Ksh ${item.price}`;
    list.appendChild(li);
  });

  document.getElementById("total").textContent = total;
}

function placeOrder() {
  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let hostel = document.getElementById("hostel").value;

  if (!name || !phone || !hostel) {
    alert("Please fill all details");
    return;
  }

  if (cart.length === 0) {
    alert("Cart is empty");
    return;
  }

  let orderDetails = "🛒 *New Order - CampusBites KU* %0A%0A";

  cart.forEach(item => {
    orderDetails += `- ${item.name} (Ksh ${item.price})%0A`;
  });

  orderDetails += `%0ATotal: Ksh ${total}%0A`;
  orderDetails += `Name: ${name}%0A`;
  orderDetails += `Phone: ${phone}%0A`;
  orderDetails += `Hostel: ${hostel}%0A`;

  let yourNumber = "254792661085"

  let whatsappURL = `https://wa.me/${254792661085}?text=${orderDetails}`;

  window.open(whatsappURL, "_blank");
}