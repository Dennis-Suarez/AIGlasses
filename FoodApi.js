function fetchAPI() {
    let barcode = document.getElementById("barcode").value;
    let container = document.getElementById("container");


    if (!barcode) {
        container.innerHTML = "<p>No barcode detected. Please try scanning a barcode.</p>";
        return;
    }

    fetch("https://world.openfoodfacts.org/api/v0/product/" + barcode)
        .then(foodItem => foodItem.json())
        .then(data => {
            console.log(data);
            if (data.product) {
                container.innerHTML = `
                    <p><strong>Calories: </strong> ${data.product.nutriments['energy-kcal_serving']} kcal</p>
                    <p><strong>Total Fat: </strong> ${data.product.nutriments['fat_serving']} g</p>
                    <p><strong>Saturated Fat: </strong> ${data.product.nutriments['saturated-fat_serving']} g</p>
                    <p><strong>Sugars: </strong> ${data.product.nutriments['sugars_serving']} g</p>
                    <p><strong>Sodium: </strong> ${data.product.nutriments['sodium_serving']} g</p>
                    <p><strong>Fiber: </strong> ${data.product.nutriments['fiber_serving']} g</p>
                    <p><strong>Protein: </strong> ${data.product.nutriments['proteins_serving']} g</p>
                `;
            } else {
                container.innerHTML = "<p>No product data found for this barcode.</p>";
            }
        })
        .catch(error => {
            console.error("Error fetching product data:", error);
            container.innerHTML = "<p>Error fetching product data. Please try again later.</p>";
        });
}
