const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");
  });




 function openVideo() {
    const modal = document.getElementById("videoModal");
    const iframe = document.getElementById("videoFrame");
    iframe.src = "https://www.youtube.com/embed/S-UcVwzrAqo?autoplay=1";
    modal.style.display = "block";
  }

  function closeVideo() {
    const modal = document.getElementById("videoModal");
    const iframe = document.getElementById("videoFrame");
    iframe.src = ""; // stop video
    modal.style.display = "none";
  }

  window.onclick = function(event) {
    const modal = document.getElementById("videoModal");
    if (event.target === modal) {
      closeVideo();
    }
  };





// Dropdown menu functionality
  const dropdowns = document.querySelectorAll(".dropdown > a");

  dropdowns.forEach(drop => {
    drop.addEventListener("click", function (e) {
      if (window.innerWidth <= 768) {  
        e.preventDefault(); 
        this.parentElement.classList.toggle("active"); 
      }
    });
  });
    
// Enhanced Cart System
class ShoppingCart {
  constructor() {
    this.items = [];
    this.total = 0;
    this.subtotal = 0;
    this.init();
  }

  init() {
    console.log("Initializing cart...");
    
    this.cartCountElement = document.getElementById("cart-count");
    this.cartItemsElement = document.getElementById("cart-items");
    this.cartTotalElement = document.getElementById("cart-total");
    this.cartSubtotalElement = document.getElementById("cart-subtotal");
    this.cartDropdown = document.getElementById("cart-dropdown");
    this.cartContent = document.getElementById("cart-content");
    this.emptyCartElement = document.getElementById("empty-cart");
    this.cartSummary = document.getElementById("cart-summary");
    this.closeCartBtn = document.getElementById("close-cart");
    this.checkoutBtn = document.getElementById("checkout-btn");

    // Debug: Check if all elements are found
    console.log("Cart elements found:", {
      cartCount: !!this.cartCountElement,
      cartItems: !!this.cartItemsElement,
      cartTotal: !!this.cartTotalElement,
      cartSubtotal: !!this.cartSubtotalElement,
      cartDropdown: !!this.cartDropdown,
      emptyCart: !!this.emptyCartElement,
      cartSummary: !!this.cartSummary,
      closeBtn: !!this.closeCartBtn,
      checkoutBtn: !!this.checkoutBtn
    });

    this.bindEvents();
    this.updateCartDisplay();
  }

  bindEvents() {
    // Cart icon click
    document.querySelector(".fa-shopping-cart").addEventListener("click", (e) => {
      e.preventDefault();
      this.toggleCart();
    });

    // Close cart button
    this.closeCartBtn.addEventListener("click", () => {
      this.hideCart();
    });

    // Close cart when clicking outside
    document.addEventListener("click", (e) => {
      if (!this.cartDropdown.contains(e.target) && 
          !e.target.closest(".fa-shopping-cart")) {
        this.hideCart();
      }
    });

    // Checkout button
    this.checkoutBtn.addEventListener("click", () => {
      this.proceedToCheckout();
    });

    // Add to cart buttons
  const addCartButtons = document.querySelectorAll(".add-cart-btn");
  addCartButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        this.addToCart(e);
      });
    });
  }

  addToCart(event) {
    // Find the closest product card container
    const productCard = event.target.closest(".sam, .sam1, .sam2, .sam3, .sam10, .sam111, .sam212, .sam313, .sam1111, .sam100, .sam2121");
    
    if (!productCard) {
      console.log("Product card not found");
      return;
    }

    // Find the product name (look for p tags with id starting with 'cut')
    const nameElement = productCard.querySelector("p[id^='cut']");
    if (!nameElement) {
      console.log("Product name not found");
      return;
    }
    const productName = nameElement.innerText;

    // Find the price (look for span tags with id starting with 'spa')
    const priceElement = productCard.querySelector("span[id^='spa']");
    if (!priceElement) {
      console.log("Price element not found");
      return;
    }
    const productPrice = parseFloat(priceElement.innerText.replace("$", ""));

    // Find the product image
    const imgElement = productCard.querySelector("img");
    if (!imgElement) {
      console.log("Product image not found");
      return;
    }
    const productImg = imgElement.src;

    console.log("Adding to cart:", { productName, productPrice, productImg });

    // Check if product already exists in cart
    const existingItem = this.items.find(item => item.name === productName);
    
    if (existingItem) {
      existingItem.quantity += 1;
      existingItem.total = existingItem.quantity * existingItem.price;
    } else {
      this.items.push({
        name: productName,
        price: productPrice,
        image: productImg,
        quantity: 1,
        total: productPrice
      });
    }

    this.updateCart();
    this.showSuccessMessage("Product added to cart!");
  }

  updateCart() {
    this.calculateTotals();
    this.updateCartCount();
    this.updateCartDisplay();
    this.saveToLocalStorage();
  }

  calculateTotals() {
    this.subtotal = this.items.reduce((sum, item) => sum + item.total, 0);
    this.total = this.subtotal; // Can add tax/shipping here later
  }

  updateCartCount() {
    const totalItems = this.items.reduce((sum, item) => sum + item.quantity, 0);
    this.cartCountElement.textContent = totalItems;
  }

  updateCartDisplay() {
    if (this.items.length === 0) {
      this.showEmptyCart();
    } else {
      this.showCartItems();
    }
  }

  showEmptyCart() {
    this.emptyCartElement.style.display = "block";
    this.cartSummary.style.display = "none";
    this.cartItemsElement.innerHTML = "";
  }

  showCartItems() {
    this.emptyCartElement.style.display = "none";
    this.cartSummary.style.display = "block";
    
    this.cartItemsElement.innerHTML = this.items.map((item, index) => `
      <li data-index="${index}">
        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
        <div class="cart-item-details">
          <p class="cart-item-name">${item.name}</p>
          <p class="cart-item-price">$${item.price.toFixed(2)}</p>
          <div class="quantity-controls">
            <button class="quantity-btn minus-btn" onclick="cart.updateQuantity(${index}, -1)">-</button>
            <span class="quantity-display">${item.quantity}</span>
            <button class="quantity-btn plus-btn" onclick="cart.updateQuantity(${index}, 1)">+</button>
          </div>
        </div>
        <button class="remove-item" onclick="cart.removeItem(${index})" title="Remove item">
          <i class="fas fa-times"></i>
        </button>
      </li>
    `).join("");

    this.cartSubtotalElement.textContent = `$${this.subtotal.toFixed(2)}`;
    this.cartTotalElement.textContent = `$${this.total.toFixed(2)}`;
  }

  updateQuantity(index, change) {
    const item = this.items[index];
    const newQuantity = item.quantity + change;
    
    if (newQuantity <= 0) {
      this.removeItem(index);
    } else {
      item.quantity = newQuantity;
      item.total = item.quantity * item.price;
      this.updateCart();
    }
  }

  removeItem(index) {
    this.items.splice(index, 1);
    this.updateCart();
  }

  toggleCart() {
    if (this.cartDropdown.style.display === "block") {
      this.hideCart();
    } else {
      this.showCart();
    }
  }

  showCart() {
    this.cartDropdown.style.display = "block";
    this.updateCartDisplay();
  }

  hideCart() {
    this.cartDropdown.style.display = "none";
  }

  showSuccessMessage(message) {
    // Create success message element
    const successMsg = document.createElement("div");
    successMsg.className = "success-message";
    successMsg.textContent = message;
    successMsg.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #28a745;
      color: white;
      padding: 12px 20px;
      border-radius: 6px;
      z-index: 10000;
      animation: slideInRight 0.3s ease-out;
    `;

    document.body.appendChild(successMsg);

    // Remove after 3 seconds
    setTimeout(() => {
      successMsg.remove();
    }, 3000);
  }

  proceedToCheckout() {
    if (this.items.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    
    // Redirect to checkout page
    window.location.href = "checkout.html";
  }

  saveToLocalStorage() {
    localStorage.setItem("cart", JSON.stringify(this.items));
  }

  loadFromLocalStorage() {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      this.items = JSON.parse(savedCart);
      this.updateCart();
    }
  }

  // Test method for debugging
  addTestItem() {
    const testItem = {
      name: "Test Product",
      price: 99.99,
      image: "lukas/imgi_2_product-1.png",
      quantity: 1,
      total: 99.99
    };
    
    this.items.push(testItem);
    this.updateCart();
    console.log("Test item added:", testItem);
  }

  clearCart() {
    this.items = [];
    this.updateCart();
  }
}

setTimeout(() => {
  console.log("Adding test item...");
  cart.addTestItem();
}, 1000);


// Initialize cart when page loads
let cart;
window.addEventListener('load', () => {
  console.log("Window loaded, initializing cart...");
  
  // Preloader functionality
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.style.display = 'none';
    }, 2500);
  }

  // Initialize cart
  cart = new ShoppingCart();
  cart.loadFromLocalStorage();
  
  // Add test item for debugging (remove this later)
  setTimeout(() => {
    console.log("Adding test item...");
    cart.addTestItem();
  }, 1000);
  
  console.log("Cart initialization complete");
});

// Add slideInRight animation to CSS
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translateX(100%);
    }
    to {    
      opacity: 1;
      transform: translateX(0);
    }
  }
`;
document.head.appendChild(style);

