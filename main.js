const params = new URLSearchParams(window.location.search);

const page = Number(params.get("page")) || 1;

const limit = 10;
const skip = (page - 1) * limit;

fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`)
  .then(response => response.json())
  .then(data => {
    console.log(data);
    const filterProduct = data?.products?.map(product => ({
      id: product?.id,
      title: product?.title,
      price: product?.price,
      rating: product?.rating,
      thumbnail: product?.thumbnail,
      detailsUrl: `single.html?id=${product?.id}&page=${page}`,
    }));
    const productsContainer = document.getElementById("products");

    productsContainer.innerHTML = filterProduct
      .map(
        product => `
          <div class="product-card">
            <img src="${product?.thumbnail}" alt="${product?.title}">
            <h3>${product?.title}</h3>
            <p>Price: $${product?.price}</p>
            <p>Rating: ${product?.rating}</p>
            <a href="${product?.detailsUrl}">
              View Details
            </a>
          </div>
        `
      )
      .join("");
       // Pagination
    const totalPages = Math.ceil(data.total / limit);

    let paginationHTML = "";

    if (page > 1) {
      paginationHTML += `
        <a href="?page=${page - 1}">Previous</a>
      `;
    }

    for (let i = 1; i <= totalPages; i++) {
      paginationHTML += `
        <a href="?page=${i}">
          ${i}
        </a>
      `;
    }

    if (page < totalPages) {
      paginationHTML += `
        <a href="?page=${page + 1}">Next</a>
      `;
    }

    const paginationContainer = document.getElementById("pagination");
    paginationContainer.innerHTML = paginationHTML;
  })
  .catch(error => console.error(error));