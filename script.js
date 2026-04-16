const data = {
  starters: [
    {name:"Paneer Tikka", price:180},
    {name:"Chicken Tikka", price:220},
    {name:"French Fries", price:80}
  ],
  appetizers: [
    {name:"Chilli Paneer", price:170},
    {name:"Chicken 65", price:200},
    {name:"Cheese Balls", price:140}
  ],
  maincourse: [
    {name:"Paneer Butter Masala", price:220},
    {name:"Chicken Biryani", price:250},
    {name:"Butter Chicken", price:260}
  ],
  desserts: [
    {name:"Gulab Jamun", price:80},
    {name:"Ice Cream", price:70},
    {name:"Brownie", price:150}
  ]
};

let cart = {};

function loadMenu() {
  for (let cat in data) {
    const container = document.getElementById(cat + "List");
    data[cat].forEach((item, index) => {
      let card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <h4>${item.name}</h4>
        <p class="price">₹${item.price}</p>
        <button onclick="addItem('${cat}',${index})">Add</button>
      `;
      container.appendChild(card);
    });
  }
}

function addItem(cat, index) {
  let key = cat + index;
  cart[key] = cart[key] || {...data[cat][index], qty:0};
  cart[key].qty++;
  updateCart();
}

function updateCart() {
  let total = 0, count = 0;
  for (let key in cart) {
    total += cart[key].price * cart[key].qty;
    count += cart[key].qty;
  }
  document.getElementById("total").innerText = total;
  document.getElementById("count").innerText = count;
}

function toggleCart() {
  const panel = document.getElementById("cartPanel");
  const overlay = document.getElementById("cartOverlay");

  if (panel.style.display === "block") {
    panel.style.display = "none";
    overlay.style.display = "none";
  } else {
    panel.style.display = "block";
    overlay.style.display = "block";
    showCart();
  }
}

function showCart() {
  let output = "", total = 0;

  for (let key in cart) {
    let item = cart[key];
    let cost = item.price * item.qty;
    total += cost;

    output += `
      <p>${item.name} x ${item.qty} = ₹${cost}</p>
      <button onclick="cart[key].qty++;showCart();updateCart()">+</button>
      <button onclick="cart[key].qty--; if(cart[key].qty<=0) delete cart[key]; showCart();updateCart()">-</button>
      <button onclick="delete cart[key];showCart();updateCart()">Remove</button>
      <hr>
    `;
  }

  document.getElementById("cartItems").innerHTML = output;
  document.getElementById("finalTotal").innerText = total;
}

function placeOrder() {
  const table = document.getElementById("tableNo").value;
  if (!table) {
    alert("Enter table number");
    return;
  }
  alert("Order placed for Table " + table + " ✅");
}

loadMenu();