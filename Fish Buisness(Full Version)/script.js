// ======================================
// FRESH CATCH - COMPLETE JAVASCRIPT FILE
// Mobile Friendly • Optimized • Clean
// ======================================


// ===============================
// DOM ELEMENTS
// ===============================

const header = document.querySelector("header");
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");
const menuToggle = document.getElementById("menu-bar");
const form = document.querySelector("form");


// ===============================
// 1. HEADER SCROLL EFFECT
// ===============================

function handleHeaderScroll() {
    if (!header) return;

    if (window.scrollY > 50) {
        header.style.padding = "12px 8%";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,0.15)";
    } else {
        header.style.padding = "18px 8%";
        header.style.boxShadow = "0 8px 20px rgba(0,0,0,0.08)";
    }
}


// ===============================
// 2. ACTIVE NAVIGATION LINK
// ===============================

function updateActiveNav() {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - header.offsetHeight - 20;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
}


// ===============================
// 3. MOBILE MENU CLOSE
// ===============================

function handleMobileMenu() {
    if (!menuToggle) return;

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            menuToggle.checked = false;
        });
    });
}


// ===============================
// 4. SMOOTH SCROLL (ADAPTIVE)
// ===============================

function enableSmoothScroll() {
    const anchors = document.querySelectorAll('a[href^="#"]');

    anchors.forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));
            if (!target) return;

            window.scrollTo({
                top: target.offsetTop - header.offsetHeight,
                behavior: "smooth"
            });
        });
    });
}


// ===============================
// 5. FORM VALIDATION (MOBILE FRIENDLY)
// ===============================

function handleFormValidation() {
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = form.querySelector("input[type='text']").value.trim();
        const phone = form.querySelector("input[type='tel']")?.value.trim();
        const email = form.querySelector("input[type='email']").value.trim();
        const message = form.querySelector("textarea").value.trim();

        if (!name || !phone || !email || !message) {
            showMessage("⚠️ Please fill all fields");
            return;
        }

        if (phone.length < 10) {
            showMessage("⚠️ Enter valid phone number");
            return;
        }

        showMessage("✅ Message sent successfully!");
        form.reset();
    });
}


// ===============================
// 6. SCROLL REVEAL ANIMATION
// ===============================

function revealOnScroll() {
    const elements = document.querySelectorAll(
        ".about, .products, .reviews, .contact"
    );

    const triggerPoint = window.innerHeight * 0.85;

    elements.forEach(el => {
        const top = el.getBoundingClientRect().top;

        if (top < triggerPoint) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        } else {
            el.style.opacity = "0";
            el.style.transform = "translateY(60px)";
        }
    });
}


// ===============================
// 7. CUSTOM TOAST MESSAGE
// ===============================

function showMessage(text) {
    const msg = document.createElement("div");
    msg.innerText = text;

    msg.style.position = "fixed";
    msg.style.bottom = "15px";
    msg.style.left = "50%";
    msg.style.transform = "translateX(-50%)";
    msg.style.background = "#0a8de3";
    msg.style.color = "#fff";
    msg.style.padding = "12px 20px";
    msg.style.borderRadius = "8px";
    msg.style.boxShadow = "0 10px 20px rgba(0,0,0,0.2)";
    msg.style.zIndex = "9999";
    msg.style.fontSize = "14px";
    msg.style.textAlign = "center";
    msg.style.width = "90%";
    msg.style.maxWidth = "350px";

    document.body.appendChild(msg);

    setTimeout(() => {
        msg.remove();
    }, 3000);
}


// ===============================
// 8. PERFORMANCE OPTIMIZED SCROLL
// ===============================

let isScrolling = false;

window.addEventListener("scroll", () => {
    if (!isScrolling) {
        window.requestAnimationFrame(() => {
            handleHeaderScroll();
            updateActiveNav();
            revealOnScroll();
            isScrolling = false;
        });
        isScrolling = true;
    }
});


// ===============================
// INIT FUNCTIONS
// ===============================

window.addEventListener("load", () => {
    revealOnScroll();
    handleMobileMenu();
    enableSmoothScroll();
    handleFormValidation();
});

// ===============================
// ADD TO CART SYSTEM
// ===============================

let cart = [];
let total = 0;

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const clearCartBtn = document.getElementById("clear-cart");
const whatsappBtn = document.getElementById("send-whatsapp");

const cartBox = document.getElementById("cart-box");
const cartIcon = document.getElementById("cart-icon");
const cartFab = document.getElementById("cart-fab");

const cartCountHeader = document.getElementById("cart-count-header");
const cartCountFab = document.getElementById("cart-count-fab");

// ADD TO CART
document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", () => {

        const parent = button.closest(".cart-controls");
        const qty = parseInt(parent.querySelector(".qty").value);

        const name = button.getAttribute("data-name");
        const price = parseInt(button.getAttribute("data-price"));

        const existing = cart.find(item => item.name === name);

        if (existing) {
            existing.qty += qty;
        } else {
            cart.push({ name, price, qty });
        }

        total += price * qty;

        updateCart();
        showMessage(`${name} x${qty} added 🛒`);
    });
});


// UPDATE CART
function updateCart() {
    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            ${item.name} x${item.qty} - ₹${item.price * item.qty}
            <span data-index="${index}" style="cursor:pointer;">❌</span>
        `;

        cartItems.appendChild(li);
    });

    cartTotal.innerText = total;

    // update BOTH counts
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

    if (cartCountHeader) cartCountHeader.innerText = totalItems;
    if (cartCountFab) cartCountFab.innerText = totalItems;

    // REMOVE ITEM
    document.querySelectorAll("#cart-items span").forEach(btn => {
        btn.addEventListener("click", () => {
            const index = btn.getAttribute("data-index");

            total -= cart[index].price * cart[index].qty;
            cart.splice(index, 1);

            updateCart();
        });
    });
}

// CLEAR CART
if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
        cart = [];
        total = 0;
        updateCart();
    });
}
        
// ===============================
// TOGGLE CART (HEADER + MOBILE)
// ===============================
if (cartIcon && cartBox) {
    cartIcon.addEventListener("click", () => {
        cartBox.classList.toggle("active");
    });
}

if (cartFab && cartBox) {
    cartFab.addEventListener("click", () => {
        cartBox.classList.toggle("active");
    });
}

// ===============================
// 10. SEND TO WHATSAPP
// ===============================

whatsappBtn.addEventListener("click", () => {

    if (cart.length === 0) {
        showMessage("⚠️ Cart is empty");
        return;
    }

    let message = "🛒 *New Fish Order*%0A%0A";

    cart.forEach(item => {
        message += `• ${item.name} x${item.qty} - ₹${item.price * item.qty}%0A`;
    });

    message += `%0A*Total: ₹${cartTotal.innerText}*`;

    const phone = "919999999999";
    const url = `https://wa.me/${phone}?text=${message}`;

    window.open(url, "_blank");
});


// ===============================
// CONTACT FORM (SMART VERSION)
// ===============================

// Wait until page loads
document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector(".contact form");

    if (form) {

        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const name = form.querySelector('input[type="text"]').value.trim();
            const phone = form.querySelector('input[type="tel"]').value.trim();
            const email = form.querySelector('input[type="email"]').value.trim();
            const message = form.querySelector('textarea').value.trim();

            // Validation
            if (name === "" || phone === "" || message === "") {
                alert("Please fill all required fields!");
                return;
            }

            // WhatsApp Message
            const whatsappNumber = "919999999999"; // change number

            const text = `Hello, I want to contact you:
Name: ${name}
Phone: ${phone}
Email: ${email}
Message: ${message}`;

            const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

            // Open WhatsApp
            window.open(url, "_blank");

            // Reset form
            form.reset();
        });

    }

});
