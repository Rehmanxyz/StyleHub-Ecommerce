console.log("admin.js loaded");
const API_URL = "http://localhost:5000/api/products";

async function addProduct() {
  const name = document.getElementById("name").value;
  const price = document.getElementById("price").value;
  const category = document.getElementById("category").value;
  const image = document.getElementById("image").value;

  if (!name || !price || !category || !image) {
    alert("All fields are required ❌");
    return;
  }

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        price,
        category,
        image
      })
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Failed to add product");
      return;
    }

    alert("Product added successfully ✅");
    loadProducts();

  } catch (err) {
    console.error(err);
    alert("Server error ❌");
  }
}

async function loadProducts() {
  const res = await fetch(API_URL);
  const products = await res.json();

  const table = document.getElementById("productTable");
  table.innerHTML = "";

  products.forEach(p => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.name}</td>
      <td>$${p.price}</td>
      <td>${p.category}</td>
      <td>
        <button class="delete" onclick="deleteProduct('${p._id}')">
          Delete
        </button>
      </td>
    `;
    table.appendChild(tr);
  });
}

async function deleteProduct(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadProducts();
}

loadProducts();
async function addProduct() {
  const name = document.getElementById("name").value;
  const price = Number(document.getElementById("price").value);
  const category = document.getElementById("category").value;
  const image = document.getElementById("image").value;

  if (!name || !price || !category || !image) {
    alert("Please fill all fields");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        price,
        category,
        image
      })
    });

    if (!res.ok) {
      throw new Error("Failed to add product");
    }

    alert("✅ Product added successfully");
    location.reload();
  } catch (err) {
    console.error(err);
    alert("❌ Error adding product");
  }
}
