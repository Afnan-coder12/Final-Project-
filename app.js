// =======================
// DARK MODE
// =======================

const mode = document.getElementById("mode");

mode.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (mode.classList.contains("fa-moon")) {
        mode.classList.remove("fa-moon");
        mode.classList.add("fa-sun");
    } else {
        mode.classList.remove("fa-sun");
        mode.classList.add("fa-moon");
    }

});


// =======================
// SHOP BUTTON
// =======================

const shopBtn = document.getElementById("shopBtn");

if (shopBtn) {

    shopBtn.addEventListener("click", function () {

        alert("Welcome To Shoppy!");

    });

}


// =======================
// PRODUCT COUNTER
// =======================

const plusBtns = document.querySelectorAll(".plus");
const minusBtns = document.querySelectorAll(".minus");
const numbers = document.querySelectorAll(".number");

for (let i = 0; i < plusBtns.length; i++) {

    plusBtns[i].addEventListener("click", function () {

        let value = parseInt(numbers[i].innerText);
        value++;
        numbers[i].innerText = value;

    });

    minusBtns[i].addEventListener("click", function () {

        let value = parseInt(numbers[i].innerText);

        if (value > 1) {
            value--;
            numbers[i].innerText = value;
        }

    });

}


// =======================
// BUY NOW BUTTON
// =======================

const buyBtns = document.querySelectorAll(".buy");

buyBtns.forEach(function(btn){

    btn.addEventListener("click", function(){

        alert("Product Added Successfully!");

    });

});