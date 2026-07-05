// quantity

let quantity = 0;
function decrease() {
    if (quantity > 0) {
        quantity--;
        document.getElementById("qty").innerText = quantity;
    }
}
function increase() {
    quantity++;
    document.getElementById("qty").innerText = quantity;

}

// datetime

function showTime() {
    let now = new Date();

    let date = now.toLocaleDateString();

    let time = now.toLocaleTimeString();

    document.getElementById("datetime").innerHTML = date + " | " + time; 
}
showTime();
setInterval(showTime, 1000);
