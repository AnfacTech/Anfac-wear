
    

document.addEventListener("DOMContentLoaded", function () {
    const searchBox = document.getElementById("searchBox");
    const products = document.querySelectorAll(".collection-item");

    searchBox.addEventListener("input", function () {
        const searchValue = searchBox.value.toLowerCase();

        products.forEach(product => {
            const productName = product.querySelector("p").textContent.toLowerCase();
            
            if (productName.includes(searchValue)) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }
        });
    });
});
function filterCategory(category) {
    let products = document.querySelectorAll('.product-card');
    products.forEach(product => {
        if (product.getAttribute('data-category') === category || category === 'all') {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });

