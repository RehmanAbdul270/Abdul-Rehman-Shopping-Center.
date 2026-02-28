// Initial Dummy Data
const defaultProducts = {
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

// Initialize Local Storage if empty
if (!localStorage.getItem('products')) {
    localStorage.setItem('products', JSON.stringify(defaultProducts));
}

let products = JSON.parse(localStorage.getItem('products'));

// Migration: Add gents category to existing storage if it doesn't exist
if (!products.gents) {
    products.gents = [...defaultProducts.gents];
    localStorage.setItem('products', JSON.stringify(products));
}

// Global Site Settings defaults
const defaultSettings = {
    phone: '0308-5224227',
    address: 'Abdul Rehman Shopping Center, Anarkali Bazar, Fort Abbas',
    email: 'info@arsc.com.pk',
    facebook: '#',
    instagram: '#',
    tiktok: '#'
};

if (!localStorage.getItem('siteSettings')) {
    localStorage.setItem('siteSettings', JSON.stringify(defaultSettings));
}

let siteSettings = JSON.parse(localStorage.getItem('siteSettings'));

// Admin UI Elements
const addForm = document.getElementById('add-product-form');
const adminProductList = document.getElementById('admin-product-list');
const settingsForm = document.getElementById('settings-form');
const toast = document.getElementById('toast');

// Render Admin Products
function renderAdminProducts() {
    if (!adminProductList) return;

    let html = '';

    const allProducts = [
        ...products.general.map(p => ({ ...p, catKey: 'general' })),
        ...products.cosmetics.map(p => ({ ...p, catKey: 'cosmetics' })),
        ...products.kids.map(p => ({ ...p, catKey: 'kids' })),
        ...(products.gents ? products.gents.map(p => ({ ...p, catKey: 'gents' })) : [])
    ];

    allProducts.forEach(product => {
        // Build HTML for all images
        let imagesHtml = '';
        if (product.images && product.images.length > 0) {
            imagesHtml = product.images.map(imgSrc => `<img src="${imgSrc}" alt="${product.name}">`).join('');
        } else if (product.img) {
            imagesHtml = `<img src="${product.img}" alt="${product.name}">`;
        }

        let videoHtml = '';
        if (product.video) {
            videoHtml = `<video src="${product.video}" style="width: 40px; height: 40px; border-radius: 6px; object-fit: cover;" autoplay muted loop></video>`;
        }

        html += `
            <div class="product-item">
                <div class="product-item-details">
                    <div style="display:flex; flex-wrap:wrap; gap:5px; margin-right:15px;">
                        ${imagesHtml}
                        ${videoHtml}
                    </div>
                    <div>
                        <div class="product-item-title">${product.name}</div>
                        <div style="font-size:0.8rem; color:var(--text-muted);">${product.category}</div>
                    </div>
                    <div class="product-item-price">Rs ${product.price}</div>
                    ${product.badge ? `<div class="product-item-badge">${product.badge}</div>` : ''}
                </div>
                <button class="delete-btn" onclick="deleteProduct('${product.catKey}', '${product.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });

    adminProductList.innerHTML = html;
}

// Image & Video Upload Preview Logic
let pendingImages = [];
let pendingVideo = null;
const fileInput = document.getElementById('p-img');
const previewContainer = document.getElementById('image-preview-container');

const vidInput = document.getElementById('p-vid');
const vidPreviewContainer = document.getElementById('video-preview-container');

// Helper function to read a file as Base64 promise
const readFileAsBase64 = (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (event) => resolve(event.target.result);
        reader.onerror = (error) => reject(error);
        reader.readAsDataURL(file);
    });
};

if (vidInput) {
    vidInput.addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Ensure it is a relatively small video otherwise localStorage might throw QuotaExceededError
        if (file.size > 5 * 1024 * 1024) { // 5MB limit check (optional but recommended for localStorage)
            showToast('Video is too large. Please upload a smaller video.');
            vidInput.value = '';
            return;
        }

        try {
            pendingVideo = await readFileAsBase64(file);
            renderVideoPreview();
        } catch (error) {
            showToast('Error reading video!');
        }
    });
}

function renderVideoPreview() {
    if (!vidPreviewContainer) return;
    if (pendingVideo) {
        vidPreviewContainer.innerHTML = `
            <div style="position:relative; width:150px; border:1px solid #ccc; border-radius:6px; padding:5px;">
                <video src="${pendingVideo}" style="width:100%; border-radius:4px;" controls autoplay muted></video>
                <button type="button" onclick="removePendingVideo()" style="position:absolute; top:-5px; right:-5px; background:red; color:white; border:none; border-radius:50%; width:20px; height:20px; font-size:12px; cursor:pointer; z-index:10;">&times;</button>
            </div>
        `;
    } else {
        vidPreviewContainer.innerHTML = '';
        if (vidInput) vidInput.value = '';
    }
}

window.removePendingVideo = () => {
    pendingVideo = null;
    renderVideoPreview();
};

if (fileInput) {
    fileInput.addEventListener('change', async (e) => {
        const files = Array.from(e.target.files);

        if (pendingImages.length + files.length > 5) {
            showToast('You can only upload up to 5 images total!');
            fileInput.value = ''; // Reset input
            return;
        }

        try {
            const base64Images = await Promise.all(files.map(file => readFileAsBase64(file)));
            pendingImages = [...pendingImages, ...base64Images];

            // Render previews
            renderPreviews();

            // Reset input so user can click and add more if needed
            fileInput.value = '';
        } catch (error) {
            showToast('Error reading images!');
        }
    });
}

function renderPreviews() {
    if (!previewContainer) return;
    previewContainer.innerHTML = pendingImages.map((imgSrc, index) => `
        <div style="position:relative; width:60px; height:60px;">
            <img src="${imgSrc}" style="width:100%; height:100%; object-fit:cover; border-radius:6px; border:1px solid #ccc;">
            <button type="button" onclick="removePendingImage(${index})" style="position:absolute; top:-5px; right:-5px; background:red; color:white; border:none; border-radius:50%; width:18px; height:18px; font-size:10px; cursor:pointer;">&times;</button>
        </div>
    `).join('');
}

window.removePendingImage = (index) => {
    pendingImages.splice(index, 1);
    renderPreviews();
};

// Add New Product
if (addForm) {
    addForm.addEventListener('submit', (e) => {
        e.preventDefault();

        if (pendingImages.length === 0) {
            showToast('Please select at least one image!');
            return;
        }

        try {
            const catKey = document.getElementById('p-category').value;
            const newProduct = {
                id: 'p' + Date.now(),
                name: document.getElementById('p-name').value,
                price: parseInt(document.getElementById('p-price').value),
                images: [...pendingImages], // Store as an array
                img: pendingImages[0],      // Store first image for backward compatibility
                video: pendingVideo,        // Store the optional video base64
                category: document.getElementById('p-category').options[document.getElementById('p-category').selectedIndex].text,
                badge: document.getElementById('p-badge').value || null
            };

            products[catKey].unshift(newProduct);
            localStorage.setItem('products', JSON.stringify(products));

            addForm.reset();
            pendingImages = [];
            pendingVideo = null;
            renderPreviews();
            renderVideoPreview();
            renderAdminProducts();
            showToast('Product Added Successfully!');
        } catch (error) {
            // Check specifically for storage quota
            if (error.name === 'QuotaExceededError') {
                showToast('Storage full! The video might be too large for local browsing data.');
            } else {
                showToast('Error saving product!');
            }
            console.error(error);
        }
    });
}

// Delete Product
window.deleteProduct = (catKey, id) => {
    if (confirm('Are you sure you want to delete this product?')) {
        products[catKey] = products[catKey].filter(p => p.id !== id);
        localStorage.setItem('products', JSON.stringify(products));
        renderAdminProducts();
        showToast('Product Deleted!');
    }
};

// Settings UI Updates
if (settingsForm) {
    // Populate form
    document.getElementById('s-phone').value = siteSettings.phone || '';
    document.getElementById('s-address').value = siteSettings.address || '';
    document.getElementById('s-email').value = siteSettings.email || '';
    document.getElementById('s-facebook').value = siteSettings.facebook === '#' ? '' : siteSettings.facebook;
    document.getElementById('s-instagram').value = siteSettings.instagram === '#' ? '' : siteSettings.instagram;
    document.getElementById('s-tiktok').value = siteSettings.tiktok === '#' ? '' : siteSettings.tiktok;

    // Save Settings
    settingsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        siteSettings = {
            phone: document.getElementById('s-phone').value,
            address: document.getElementById('s-address').value,
            email: document.getElementById('s-email').value || 'info@arsc.com.pk',
            facebook: document.getElementById('s-facebook').value || '#',
            instagram: document.getElementById('s-instagram').value || '#',
            tiktok: document.getElementById('s-tiktok').value || '#'
        };
        localStorage.setItem('siteSettings', JSON.stringify(siteSettings));
        showToast('Settings Saved! Changes are now live on the website.');
    });
}

// Toast Notification
function showToast(msg) {
    toast.innerText = msg;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Initialize Admin
if (adminProductList) {
    renderAdminProducts();
}
