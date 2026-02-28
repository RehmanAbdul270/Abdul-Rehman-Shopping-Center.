// Fetch Products from Local Storage
let currentProducts = JSON.parse(localStorage.getItem('products'));

const defaultData = {
    general: [
        { id: 'g1', name: 'Premium Rice 5kg', price: 1200, img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=500&q=60', category: 'General' },
        { id: 'g2', name: 'Cooking Oil 3L', price: 1800, img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=500&q=60', category: 'General' },
        { id: 'g3', name: 'Assorted Spices Pack', price: 450, img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=500&q=60', category: 'General' },
        { id: 'g4', name: 'Dairy Milk Family Pack', price: 500, img: 'https://images.unsplash.com/photo-1511381939415-e440ce44d99c?auto=format&fit=crop&w=500&q=60', category: 'General' }
    ],
    cosmetics: [
        { id: 'c1', name: 'Matte Lipstick Set', price: 850, img: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=500&q=60', category: 'Cosmetics', badge: 'New Arrival' },
        { id: 'c2', name: 'Foundations Pro Glow', price: 1500, img: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=500&q=60', category: 'Cosmetics' },
        { id: 'c3', name: 'Skincare Kit', price: 2100, img: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=500&q=60', category: 'Cosmetics' },
        { id: 'c4', name: 'Eye Shadow Palette', price: 1200, img: 'https://images.unsplash.com/photo-1512496115841-ba66649fb756?auto=format&fit=crop&w=500&q=60', category: 'Cosmetics' }
    ],
    kids: [
        { id: 'k1', name: 'Boys Casual T-Shirt', price: 750, img: 'https://images.unsplash.com/photo-1519241047957-be31d7379a5d?auto=format&fit=crop&w=500&q=60', category: 'Kids', badge: 'Hot' },
        { id: 'k2', name: 'Girls Floral Dress', price: 1300, img: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=500&q=60', category: 'Kids' },
        { id: 'k3', name: 'Kids Denim Jeans', price: 1100, img: 'https://images.unsplash.com/photo-1582213709085-f538d380fb37?auto=format&fit=crop&w=500&q=60', category: 'Kids' },
        { id: 'k4', name: 'Winter Hoodie for Kids', price: 1600, img: 'https://images.unsplash.com/photo-1604467794349-0b74285ce0e1?auto=format&fit=crop&w=500&q=60', category: 'Kids' }
    ],
    gents: [
        { id: 'ge1', name: 'Premium Unstitched Boski', price: 4500, img: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=500&q=60', category: 'Gents', badge: 'New Variety' },
        { id: 'ge2', name: 'Men Stitched Kurta (White)', price: 2500, img: 'https://images.unsplash.com/photo-1620011406834-8ab39d1b64ff?auto=format&fit=crop&w=500&q=60', category: 'Gents' },
        { id: 'ge3', name: 'Wash and Wear Suit (Navy Blue)', price: 3200, img: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=500&q=60', category: 'Gents', badge: 'Best Seller' },
        { id: 'ge4', name: 'Cotton Shalwar Kameez', price: 2800, img: 'https://images.unsplash.com/photo-1550639525-c97d455acf70?auto=format&fit=crop&w=500&q=60', category: 'Gents' },
        { id: 'ge5', name: 'Latha Unstitched Fabric', price: 3500, img: 'https://images.unsplash.com/photo-1605333118915-d72ebd8443ce?auto=format&fit=crop&w=500&q=60', category: 'Gents' },
        { id: 'ge6', name: 'Embroidered Mens Kurta', price: 3800, img: 'https://images.unsplash.com/photo-1507672251012-bd7dce127f8a?auto=format&fit=crop&w=500&q=60', category: 'Gents' },
        { id: 'ge7', name: 'Karandi Winter Suit', price: 4200, img: 'https://images.unsplash.com/photo-1614088001639-656e184edbca?auto=format&fit=crop&w=500&q=60', category: 'Gents', badge: 'Winter' },
        { id: 'ge8', name: 'Mens Waistcoat (Grey)', price: 3000, img: 'https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?auto=format&fit=crop&w=500&q=60', category: 'Gents' }
    ]
};

// If no products in storage (first time load), set default data
if (!currentProducts) {
    localStorage.setItem('products', JSON.stringify(defaultData));
    currentProducts = defaultData;
}

// If currentProducts doesnt have gents fallback
if (currentProducts && !currentProducts.gents) {
    currentProducts.gents = [...defaultData.gents];
    localStorage.setItem('products', JSON.stringify(currentProducts));
}
let cart = [];

// DOM Elements
const cartCount = document.getElementById('cart-count');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');
const cartOverlay = document.getElementById('cart-overlay');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const checkoutBtn = document.getElementById('checkout-btn');
const checkoutForm = document.getElementById('checkout-form');
const backToCartBtn = document.getElementById('back-to-cart');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileNav = document.getElementById('mobile-nav');
const header = document.getElementById('header');
const toast = document.getElementById('toast');
let lightboxProductId = null;
let siteSettings = JSON.parse(localStorage.getItem('siteSettings'));

if (!siteSettings) {
    siteSettings = {
        phone: '0308-5224227',
        address: 'Abdul Rehman Shopping Center, Anarkali Bazar, Fort Abbas',
        email: 'info@arsc.com.pk',
        facebook: '#',
        instagram: '#',
        tiktok: '#'
    };
    localStorage.setItem('siteSettings', JSON.stringify(siteSettings));
}

// Lightbox Elements
const lightboxOverlay = document.getElementById('lightbox-overlay');
const lightboxImg = document.getElementById('lightbox-img');
const closeLightboxBtn = document.getElementById('close-lightbox');
const prevLightboxBtn = document.getElementById('prev-lightbox');
const nextLightboxBtn = document.getElementById('next-lightbox');

window.changeImage = (productId, direction) => {
    const imgElement = document.getElementById(`img-main-${productId}`);
    // Support existing localStorage keys without 'gents' by using an empty array fallback
    const gentsArray = currentProducts.gents || [];
    const productsArray = [...currentProducts.general, ...currentProducts.cosmetics, ...currentProducts.kids, ...gentsArray];
    const product = productsArray.find(p => p.id === productId);

    if (!product || !product.images || product.images.length <= 1) return;

    let currentIndex = product.images.indexOf(imgElement.src);
    // If somehow not found or using base64 mismatch, fallback to 0
    if (currentIndex === -1) currentIndex = 0;

    let newIndex = currentIndex + direction;
    if (newIndex >= product.images.length) newIndex = 0;
    if (newIndex < 0) newIndex = product.images.length - 1;

    imgElement.src = product.images[newIndex];
};

// Lightbox Logic
window.openLightbox = (productId) => {
    const gentsArray = currentProducts.gents || [];
    const productsArray = [...currentProducts.general, ...currentProducts.cosmetics, ...currentProducts.kids, ...gentsArray];
    const product = productsArray.find(p => p.id === productId);
    if (!product) return;

    lightboxProductId = productId;
    const currentImgElement = document.getElementById(`img-main-${productId}`);
    lightboxImg.src = currentImgElement.src;

    // Show/Hide navigation buttons depending on image count
    if (product.images && product.images.length > 1) {
        prevLightboxBtn.style.display = 'flex';
        nextLightboxBtn.style.display = 'flex';
    } else {
        prevLightboxBtn.style.display = 'none';
        nextLightboxBtn.style.display = 'none';
    }

    lightboxOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
};

function closeLightbox() {
    lightboxOverlay.classList.remove('active');
    lightboxProductId = null;
    document.body.style.overflow = 'auto'; // Restore background scrolling
}

if (closeLightboxBtn) {
    closeLightboxBtn.addEventListener('click', closeLightbox);

    // Close on background click
    lightboxOverlay.addEventListener('click', (e) => {
        if (e.target === lightboxOverlay) closeLightbox();
    });

    // Handle next/prev in lightbox
    prevLightboxBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        changeImage(lightboxProductId, -1);
        // Sync lightbox image with main card image
        lightboxImg.src = document.getElementById(`img-main-${lightboxProductId}`).src;
    });

    nextLightboxBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        changeImage(lightboxProductId, 1);
        // Sync lightbox image with main card image
        lightboxImg.src = document.getElementById(`img-main-${lightboxProductId}`).src;
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightboxOverlay.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') { changeImage(lightboxProductId, -1); lightboxImg.src = document.getElementById(`img-main-${lightboxProductId}`).src; }
        if (e.key === 'ArrowRight') { changeImage(lightboxProductId, 1); lightboxImg.src = document.getElementById(`img-main-${lightboxProductId}`).src; }
    });
}

window.playVideo = (productId, videoSrc) => {
    const container = document.getElementById(`media-container-${productId}`);
    container.innerHTML = `<video src="${videoSrc}" style="width:100%; height:100%; object-fit:cover;" controls autoplay></video>`;

    // Toggle buttons
    event.currentTarget.classList.add('hidden');
    document.getElementById(`close-vid-${productId}`).classList.remove('hidden');

    // Hide arrow buttons if any
    const prevBtn = container.parentElement.querySelector('.prev');
    const nextBtn = container.parentElement.querySelector('.next');
    if (prevBtn) prevBtn.style.display = 'none';
    if (nextBtn) nextBtn.style.display = 'none';
};

window.closeVideo = (productId, mainImgSrc) => {
    const container = document.getElementById(`media-container-${productId}`);
    container.innerHTML = `<img src="${mainImgSrc}" alt="Product" class="product-img" id="img-main-${productId}" style="width:100%; height:100%; object-fit:cover;">`;

    // Toggle buttons
    event.currentTarget.classList.add('hidden');
    event.currentTarget.parentElement.querySelector('.play-vid').classList.remove('hidden');

    // Show arrow buttons if any
    const prevBtn = container.parentElement.querySelector('.prev');
    const nextBtn = container.parentElement.querySelector('.next');
    if (prevBtn) prevBtn.style.display = 'block';
    if (nextBtn) nextBtn.style.display = 'block';
};

// Render Products
function renderProducts(sectionId, productsArray) {
    const grid = document.getElementById(sectionId);
    grid.innerHTML = productsArray.map(product => {
        const hasMultiple = product.images && product.images.length > 1;
        const mainImgSrc = product.images && product.images.length > 0 ? product.images[0] : product.img;

        return `
        <div class="product-card">
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            <div class="product-img-wrapper" style="position: relative; height: 250px; background: #000;">
                <div id="media-container-${product.id}" style="width:100%; height:100%;">
                    <img src="${mainImgSrc}" alt="${product.name}" class="product-img" id="img-main-${product.id}" style="width:100%; height:100%; object-fit:cover; cursor: zoom-in;" onclick="openLightbox('${product.id}')">
                </div>
                
                ${product.video ? `
                    <button class="slider-btn play-vid" onclick="playVideo('${product.id}', '${product.video}')" style="position:absolute; top:10px; right:10px; background:var(--danger); color:white; border:none; width:40px; height:40px; border-radius:50%; cursor:pointer; font-size: 1rem; z-index: 10;"><i class="fas fa-play"></i></button>
                    <button id="close-vid-${product.id}" class="slider-btn close-vid hidden" onclick="closeVideo('${product.id}', '${mainImgSrc}')" style="position:absolute; top:10px; right:10px; background:white; color:var(--danger); border:none; width:40px; height:40px; border-radius:50%; cursor:pointer; font-size: 1rem; z-index: 10;"><i class="fas fa-times"></i></button>
                ` : ''}

                ${hasMultiple ? `
                    <button class="slider-btn prev" onclick="changeImage('${product.id}', -1)" style="position:absolute; top:50%; left:5px; transform:translateY(-50%); background:rgba(0,0,0,0.5); color:white; border:none; width:30px; height:30px; border-radius:50%; cursor:pointer; z-index: 5;">&#10094;</button>
                    <button class="slider-btn next" onclick="changeImage('${product.id}', 1)" style="position:absolute; top:50%; right:5px; transform:translateY(-50%); background:rgba(0,0,0,0.5); color:white; border:none; width:30px; height:30px; border-radius:50%; cursor:pointer; z-index: 5;">&#10095;</button>
                ` : ''}
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">Rs ${product.price}</div>
                <div class="product-actions">
                    <button class="btn btn-add" onclick="addToCart('${product.id}', '${product.name.replace(/'/g, "\\'")}', ${product.price}, '${mainImgSrc}')">
                        <i class="fas fa-shopping-cart"></i> Add
                    </button>
                    <button class="btn btn-share" onclick="shareOnWhatsApp(event, '${product.name.replace(/'/g, "\\'")}', ${product.price})" title="Share to order via WhatsApp">
                        <i class="fab fa-whatsapp"></i>
                    </button>
                </div>
            </div>
        </div>
    `}).join('');
}

// Initialize Render
renderProducts('grid-general', currentProducts.general);
renderProducts('grid-cosmetics', currentProducts.cosmetics);
renderProducts('grid-kids', currentProducts.kids);
renderProducts('grid-gents', currentProducts.gents || []);

// Cart Functions
window.addToCart = (id, name, price, img) => {
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ id, name, price, img, qty: 1 });
    }
    updateCartUI();

    // Open cart sidebar and show checkout form immediately
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Prevent double clicking if already hidden
    if (!checkoutBtn.classList.contains('hidden')) {
        checkoutBtn.click();
    }
};

window.updateQty = (id, change) => {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.qty += change;
        if (item.qty <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
    }
    updateCartUI();
};

function updateCartUI() {
    // Update Count
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.innerText = totalItems;

    // Render Items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Your cart is currently empty.</div>';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.img}" alt="${item.name}">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">Rs ${item.price}</div>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="updateQty('${item.id}', -1)">-</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" onclick="updateQty('${item.id}', 1)">+</button>
                    </div>
                </div>
                <button class="remove-item" onclick="updateQty('${item.id}', -${item.qty})"><i class="fas fa-trash"></i></button>
            </div>
        `).join('');
    }

    // Update Total
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    cartTotalPrice.innerText = `Rs ${total}`;
}

// Event Listeners
mobileMenuBtn.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
});

// Scroll Header Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Cart Toggle
cartBtn.addEventListener('click', () => {
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
});

closeCartBtn.addEventListener('click', () => {
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
    hideCheckout();
});

cartOverlay.addEventListener('click', (e) => {
    if (e.target === cartOverlay) {
        cartOverlay.classList.remove('active');
        document.body.style.overflow = '';
        hideCheckout();
    }
});

// Checkout Flow
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        showToast('Your cart is empty!');
        return;
    }
    checkoutBtn.classList.add('hidden');
    checkoutForm.classList.remove('hidden');
});

backToCartBtn.addEventListener('click', hideCheckout);

function hideCheckout() {
    checkoutForm.classList.add('hidden');
    checkoutBtn.classList.remove('hidden');
}

// Order Submission
checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(checkoutForm);

    // Extract new form fields
    const name = formData.get('name');
    const phoneCustomer = formData.get('phone');
    const email = formData.get('email') || 'N/A';
    const province = formData.get('province');
    const city = formData.get('city');
    const address = formData.get('address');
    const notes = formData.get('notes') || 'None';
    const paymentMethod = formData.get('payment') === 'cod' ? 'Cash on Delivery (COD)' : 'Net Payment / Bank Transfer';

    // Build the order summary text
    let orderText = `*New Order: Abdul Rehman Shopping Center*\n\n`;
    orderText += `*Customer Details:*\n`;
    orderText += `Name: ${name}\n`;
    orderText += `Phone: ${phoneCustomer}\n`;
    if (email !== 'N/A') orderText += `Email: ${email}\n`;
    orderText += `Location: ${city}, ${province}\n`;
    orderText += `Address: ${address}\n\n`;

    orderText += `*Order Items:*\n`;
    let totalAmount = 0;
    cart.forEach((item, index) => {
        orderText += `${index + 1}. ${item.name} (x${item.qty}) - Rs ${item.price * item.qty}\n`;
        totalAmount += (item.price * item.qty);
    });

    orderText += `\n*Total Amount:* Rs ${totalAmount}\n`;
    orderText += `*Payment Method:* ${paymentMethod}\n`;
    if (notes !== 'None') orderText += `*Notes:* ${notes}\n`;

    // Get Admin Phone Number
    const cleanPhone = siteSettings.phone.replace(/[^0-9]/g, '');
    const adminPhone = cleanPhone.startsWith('92') ? cleanPhone : (cleanPhone.startsWith('0') ? '92' + cleanPhone.substring(1) : '92' + cleanPhone);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${adminPhone}&text=${encodeURIComponent(orderText)}`;

    // Redirect to WhatsApp
    window.open(whatsappUrl, '_blank');

    // Clear Cart and close overlay
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
    cart = [];
    updateCartUI();
    hideCheckout();
    checkoutForm.reset();

    if (paymentMethod.includes('COD')) {
        showToast('Order details sent to WhatsApp! We will contact you soon.');
    } else {
        showToast('Order details sent! Please proceed with Net Payment on WhatsApp.');
    }
});

// Toast Notification
function showToast(msg) {
    toast.innerText = msg;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Apply Global Settings
function applySettings() {
    // Social Links
    const facebookLinks = document.querySelectorAll('.fa-facebook-f');
    const instagramLinks = document.querySelectorAll('.fa-instagram');
    const tiktokLinks = document.querySelectorAll('.fa-tiktok');
    const whatsappLinks = document.querySelectorAll('.fa-whatsapp:not(.btn-share i)');

    facebookLinks.forEach(icon => {
        if (icon.parentElement.tagName === 'A') icon.parentElement.href = siteSettings.facebook;
    });

    instagramLinks.forEach(icon => {
        if (icon.parentElement.tagName === 'A') icon.parentElement.href = siteSettings.instagram;
    });

    tiktokLinks.forEach(icon => {
        if (icon.parentElement.tagName === 'A') icon.parentElement.href = siteSettings.tiktok || '#';
    });

    const cleanPhone = siteSettings.phone.replace(/[^0-9]/g, '');
    const phoneWithCode = cleanPhone.startsWith('92') ? cleanPhone : (cleanPhone.startsWith('0') ? '92' + cleanPhone.substring(1) : '92' + cleanPhone);
    const waLink = `https://api.whatsapp.com/send?phone=${phoneWithCode}`;

    whatsappLinks.forEach(icon => {
        if (icon.parentElement.tagName === 'A' && !icon.parentElement.classList.contains('btn-outline')) {
            icon.parentElement.href = waLink;
            icon.parentElement.target = '_blank';
        }
    });

    // Update Footer Contact Text
    const footerContactP = document.querySelectorAll('.footer-contact p');
    if (footerContactP.length >= 3) {
        footerContactP[0].innerHTML = `<i class="fas fa-map-marker-alt"></i> ${siteSettings.address}`;
        footerContactP[1].innerHTML = `<i class="fas fa-phone-alt"></i> ${siteSettings.phone}`;
        footerContactP[2].innerHTML = `<i class="fas fa-envelope"></i> <a href="mailto:${siteSettings.email}" style="color: inherit; text-decoration: none;">${siteSettings.email}</a>`;
    }
}

// Share on WhatsApp
window.shareOnWhatsApp = (e, product = null, price = null) => {
    e.preventDefault();
    const cleanPhone = siteSettings.phone.replace(/[^0-9]/g, '');
    const phone = cleanPhone.startsWith('92') ? cleanPhone : (cleanPhone.startsWith('0') ? '92' + cleanPhone.substring(1) : '92' + cleanPhone);

    let text = "Hello Abdul Rehman Shopping Center, I would like to inquire about your products.";

    if (product) {
        text = `Hello, I saw this product on your website: *${product}* (Rs ${price}). Can I order it?`;
    }

    const whatsappUrl = `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
};

// Initialize Settings
applySettings();

// Listen for cross-tab updates (e.g. from Admin Panel to Home Page)
// Used polling here because 'storage' events do not fire across tabs for local file:/// URLs in Chrome
let lastSettingsString = localStorage.getItem('siteSettings');
let lastProductsString = localStorage.getItem('products');

setInterval(() => {
    const currentSettings = localStorage.getItem('siteSettings');
    if (currentSettings !== lastSettingsString) {
        lastSettingsString = currentSettings;
        if (currentSettings) {
            siteSettings = JSON.parse(currentSettings);
            applySettings();
        }
    }

    const currentProds = localStorage.getItem('products');
    if (currentProds !== lastProductsString) {
        lastProductsString = currentProds;
        if (currentProds) {
            currentProducts = JSON.parse(currentProds);
            renderProducts('grid-general', currentProducts.general);
            renderProducts('grid-cosmetics', currentProducts.cosmetics);
            renderProducts('grid-kids', currentProducts.kids);
            renderProducts('grid-gents', currentProducts.gents || []);
        }
    }
}, 1000);
