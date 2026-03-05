let cart = [];

const menu = document.getElementById("menu");

menuItems.forEach((item,i)=>{

menu.innerHTML += `
<div class="item">
<img src="${item.image}">
<h3>${item.name}</h3>
<p>₹${item.price}</p>
<button onclick="addCart(${i})">Add</button>
</div>
`;

});

function addCart(i){

cart.push(menuItems[i]);

updateCart();

}

function updateCart(){

let html="";
let total=0;

cart.forEach(item=>{
html += `<p>${item.name}</p>`;
total += item.price;
});

document.getElementById("cartItems").innerHTML = html;
document.getElementById("total").innerText = total;

}

function sendOrder(){

let text="FrucoJu Order:%0A";

cart.forEach(item=>{
text += item.name + "%0A";
});

text += "%0ATotal: ₹"+document.getElementById("total").innerText;

window.open(`https://wa.me/919625924859?text=${text}`);

}
