const params = new URLSearchParams(window.location.search);

const productId = params.get("id");
const page = params.get("page");

fetch(`https://dummyjson.com/products/${productId}`)
  .then(response => response.json())
  .then(product => {
    console.log(product);

    document.querySelector("#product").innerHTML = `
      <h1>${product.title}</h1>
      <p>${product.description}</p>
    `;
  });
  document.getElementById("backBtn").addEventListener("click", () => {
  history.back();
});