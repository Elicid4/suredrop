const WHATSAPP_NUMBER = "2349027575871";
const file = document.getElementById("prod-image").files[0];

const reader = new FileReader();

reader.onload = function(e){

    const product = {
        name: document.getElementById("prod-name").value,
        price: document.getElementById("prod-price").value,
        image: e.target.result
    };

    saveProduct(product);

}

reader.readAsDataURL(file);