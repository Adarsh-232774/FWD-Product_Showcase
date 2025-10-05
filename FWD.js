
const products = [
  {id: 1, title: "Goddess Laxmi", price: 5000, category: "idols", img: "https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.amazon.in%2FPRD-CARATCAFE-Dashboard-Occasions-Festivals%2Fdp%2FB0BWJ45G8T&psig=AOvVaw2zRAGAHdBdNDloBW03DBov&ust=1759774794473000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCKDSjpfWjZADFQAAAAAdAAAAABAE"},
  {id: 2, title: "Lord Ganesh", price: 4500, category: "idols", img: "https://www.google.com/url?sa=i&url=https%3A%2F%2Fsencogoldanddiamonds.com%2Fjewellery%2Fdivine-lord-ganesh-silver-idol%3Fsrsltid%3DAfmBOooVaSzJOTKdYmYUuz5RN0iaYuhN0Cz4QuXKq0pog1AjobdvBitH&psig=AOvVaw01jY8vnpp1a5mzgv3K0cYR&ust=1759774884062000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCNiAxbrWjZADFQAAAAAdAAAAABAE"},
  {id: 3, title: "Bracelet", price: 2500, category: "fancy", img: "https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.darjewellery.com%2FSILVER-LADIES-BRACELET%2F129397%2Fbuy%3Fsrsltid%3DAfmBOorJPfvTYxvxZEJ_JOlRyuqmU3XzQ7YmQJdwA-D7qzdWlqepvNrg&psig=AOvVaw1FBvSEPmpiibU9e8K0FOrH&ust=1759774946429000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCNjax9nWjZADFQAAAAAdAAAAABAE"},
  {id: 4, title: "Plate", price: 3000, category: "regular", img: "https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.indiamart.com%2Fproddetail%2Fround-silver-plate-14728507062.html%3Fsrsltid%3DAfmBOorwEBNY-jB4lFGncYqq6ogNTxZS9_A4_uhXEtZGtwdFyiX0LdQC&psig=AOvVaw2V74dkv_wjPSKmD9D_kTL6&ust=1759774991668000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCJCu-OzWjZADFQAAAAAdAAAAABAE"}
];

let cart = [];

// Display products
const gallery = document.getElementById("item-gallery");
function displayProducts(filter="all") {
  gallery.innerHTML="";
  products.filter(p => filter==="all" || p.category===filter).forEach(product=>{
    const div=document.createElement("div");
    div.className="product";
    div.innerHTML=`
      <img src="${product.img}" alt="${product.title}">
      <h3>${product.title}</h3>
      <p>₹${product.price}</p>
      <button data-id="${product.id}" class="add-cart">Add to Cart</button>
    `;
    gallery.appendChild(div);
  });
}
displayProducts();

// Filter
document.querySelectorAll(".filter-btn").forEach(btn=>{
  btn.addEventListener("click",()=>displayProducts(btn.dataset.category));
});

// Cart logic
function updateCart() {
  document.getElementById("cart-count").textContent=cart.length;
  const cartList=document.getElementById("cart-items");
  cartList.innerHTML="";
  let total=0;
  cart.forEach((item,index)=>{
    total+=item.price;
    const li=document.createElement("li");
    li.textContent=`${item.title} - ₹${item.price}`;
    const removeBtn=document.createElement("button");
    removeBtn.textContent="❌";
    removeBtn.onclick=()=>{cart.splice(index,1); updateCart();};
    li.appendChild(removeBtn);
    cartList.appendChild(li);
  });
  document.getElementById("cart-total").textContent=total;
  document.getElementById("checkout-items").innerHTML=cart.map(c=>`<p>${c.title} - ₹${c.price}</p>`).join("");
  document.getElementById("checkout-total").textContent=total;
}

document.addEventListener("click",e=>{
  if(e.target.classList.contains("add-cart")){
    const product=products.find(p=>p.id==e.target.dataset.id);
    cart.push(product);
    updateCart();
  }
});

// Cart model
const cartModel=document.getElementById("cart-model");
document.getElementById("cart-btn").onclick=()=>cartModel.style.display="flex";
document.getElementById("close-cart").onclick=()=>cartModel.style.display="none";
window.onclick=(e)=>{ if(e.target===cartModel) cartModel.style.display="none"; };

// Checkout
document.getElementById("confirm-checkout").onclick=()=>{
  if(cart.length===0) { alert("Cart is empty!"); return; }
  alert("Thank you! Your order has been placed.");
  cart=[]; updateCart();
};

// Reviews
const reviewForm=document.getElementById("review-form");
const reviewList=document.getElementById("review-list");
reviewForm.addEventListener("submit",(e)=>{
  e.preventDefault();
  const name=document.getElementById("reviewer").value;
  const text=document.getElementById("review-text").value;
  const rating=document.getElementById("rating").value;
  const div=document.createElement("div");
  div.className="review";
  div.innerHTML=`<strong>${name}</strong> <span class="stars">${"★".repeat(rating)}${"☆".repeat(5-rating)}</span><p>${text}</p>`;
  reviewList.appendChild(div);
  reviewForm.reset();
  document.getElementById("rating").value=5;
});

// Star rating selection
const stars=document.getElementById("star-rating");
stars.addEventListener("click",(e)=>{
  const x=e.offsetX;
  const width=stars.offsetWidth;
  const rating=Math.ceil((x/width)*5);
  document.getElementById("rating").value=rating;
  stars.textContent="★".repeat(rating)+"☆".repeat(5-rating);
});
