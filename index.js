async function fetchdata() {
  let res = await fetch("https://dummyjson.com/products");
  let data = await res.json();

  let products = data.products;
  let container = document.getElementById("product-container");

  for (let i = 0; i < products.length; i++) {

    let p = products[i];

    let card = document.createElement("div");
    card.className = "card";

    card.innerHTML =
      "<div class='image-box'>" +
      "<img src='" + p.thumbnail + "'>" +
      "</div>" +

      "<div class='content'>" +
      "<h2>" + p.brand + "</h2>" +
      "<p>Category: " + p.category + "</p>" +
      "<p>Rating: " + p.rating + "</p>" +
      "<div class='price'>₹ " + p.price + "</div>" +
      "</div>";

    container.appendChild(card);
  }
}

fetchdata();