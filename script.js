
const API_URL = "https://crudcrud.com/api/428dab2900c649128bd2e9c251ae50c5/vegShop";

// READ (GET)
function loadItems() {
  axios.get(API_URL)
    .then(res => renderItems(res.data));
}

// SHOW
function renderItems(items) {
  const list = document.getElementById("itemList");
  list.innerHTML = "";

  items.forEach(item => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>
        ${item.name} | Qty: ${item.qty} | Price: ₹${item.price}
      </span>

      <div class="btn-group">
        <button onclick="buyItem('${item._id}', ${item.qty}, '${item.name}', ${item.price})">Buy</button>
        <button onclick="deleteItem('${item._id}')">Delete</button>
      </div>
    `;

    list.appendChild(li);
  });

  document.getElementById("count").innerText =
    "Total Items: " + items.length;
}

// CREATE (POST)
function addItem() {
  const name = document.getElementById("itemName").value;
  const qty = document.getElementById("itemQty").value;
  const price = document.getElementById("itemPrice").value;

  if (!name || !qty || !price) return alert("Fill all fields");

  axios.post(API_URL, {
    name,
    qty: Number(qty),
    price: Number(price)
  }).then(() => loadItems());

  document.getElementById("itemName").value = "";
  document.getElementById("itemQty").value = "";
  document.getElementById("itemPrice").value = "";
}

// UPDATE (PUT) 👉 BUY reduces quantity
function buyItem(id, qty, name, price) {
  if (qty <= 0) return;

  const updatedQty = qty - 1;

  axios.put(`${API_URL}/${id}`, {
    name,
    qty: updatedQty,
    price
  }).then(() => loadItems());
}

// DELETE
function deleteItem(id) {
  axios.delete(`${API_URL}/${id}`)
    .then(() => loadItems());
}

loadItems();