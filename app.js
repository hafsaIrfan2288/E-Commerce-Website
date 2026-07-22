// 24 Products Data Array (Men, Women, Kids)
const productsData = [
    // --- MEN CATEGORY (8 Products) ---
    { id: 1, title: "Men Casual Denim Shirt", price: 35, category: "men", description: "100% cotton slim fit denim shirt for men.", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&auto=format&fit=crop" },
    { id: 2, title: "Men Leather Jacket", price: 85, category: "men", description: "Classic black genuine leather biker jacket.", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&auto=format&fit=crop" },
    { id: 3, title: "Men Sport Sneakers", price: 50, category: "men", description: "Lightweight running sneakers with comfortable sole.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&auto=format&fit=crop" },
    { id: 4, title: "Men Analog Watch", price: 75, category: "men", description: "Elegant stainless steel wrist watch for men.", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400&auto=format&fit=crop" },
    { id: 5, title: "Men Formal Trousers", price: 40, category: "men", description: "Classic fit black formal trousers for office wear.", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&auto=format&fit=crop" },
    { id: 6, title: "Men Cotton Polo T-Shirt", price: 25, category: "men", description: "Breathable navy blue polo t-shirt.", image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400&auto=format&fit=crop" },
    { id: 7, title: "Men Casual Hoodie", price: 45, category: "men", description: "Warm fleece pullover hoodie for winter.", image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=400&auto=format&fit=crop" },
    { id: 8, title: "Men Sun Glasses", price: 20, category: "men", description: "UV protection stylish sunglasses for men.", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&auto=format&fit=crop" },

    // --- WOMEN CATEGORY (8 Products) ---
    { id: 9, title: "Women Floral Summer Dress", price: 55, category: "women", description: "Elegant floral printed summer maxi dress.", image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&auto=format&fit=crop" },
    { id: 10, title: "Women Leather Handbag", price: 65, category: "women", description: "Spacious designer leather handbag for women.", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&auto=format&fit=crop" },
    { id: 11, title: "Women High Heels", price: 60, category: "women", description: "Stylish party wear high heel sandals.", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&auto=format&fit=crop" },
    { id: 12, title: "Women Cosmetic Makeup Kit", price: 45, category: "women", description: "All-in-one beauty palette and cosmetics kit.", image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&auto=format&fit=crop" },
    { id: 13, title: "Women Denim Jacket", price: 50, category: "women", description: "Trendy blue denim jacket for casual outings.", image: "https://images.unsplash.com/photo-1544441893-675973e31985?w=400&auto=format&fit=crop" },
    { id: 14, title: "Women Silk Scarf", price: 18, category: "women", description: "Soft premium silk printed scarf.", image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&auto=format&fit=crop" },
    { id: 15, title: "Women Casual Top", price: 28, category: "women", description: "Comfortable white cotton top for women.", image: "https://images.unsplash.com/photo-1564257631407-4deb12d10456?w=400&auto=format&fit=crop" },
    { id: 16, title: "Women Smart Bracelet Watch", price: 70, category: "women", description: "Rose gold luxury watch for women.", image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=400&auto=format&fit=crop" },

    // --- KIDS CATEGORY (8 Products) ---
    { id: 17, title: "Kids Printed Graphic T-Shirt", price: 15, category: "kids", description: "Soft cotton graphic t-shirt for kids.", image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&auto=format&fit=crop" },
    { id: 18, title: "Boys Sports Shoes", price: 30, category: "kids", description: "Durable and lightweight sports shoes for kids.", image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=400&auto=format&fit=crop" },
    { id: 19, title: "Die-Cast Toy Racing Cars", price: 22, category: "kids", description: "Set of 5 mini die-cast toy cars.", image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400&auto=format&fit=crop" },
    { id: 20, title: "Cute Plush Teddy Bear", price: 20, category: "kids", description: "Super soft teddy bear toy for children.", image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=400&auto=format&fit=crop" },
    { id: 21, title: "Kids Winter Hoodie", price: 35, category: "kids", description: "Warm and cozy fleece hoodie for boys and girls.", image: "https://images.unsplash.com/photo-1519238313530-99bdd11df2ea?w=400&auto=format&fit=crop" },
    { id: 22, title: "Kids School Backpack", price: 28, category: "kids", description: "Spacious water-resistant school bag.", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&auto=format&fit=crop" },
    { id: 23, title: "Kids Digital Smart Watch", price: 40, category: "kids", description: "Fun digital watch with silicone strap.", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&auto=format&fit=crop" },
    { id: 24, title: "Kids Stretchable Denim Shorts", price: 18, category: "kids", description: "Comfortable summer denim shorts for children.", image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&auto=format&fit=crop" }
];

// Helper function to create HTML Card string
function createCardHTML(product) {
    return `
        <div class="product-card">
            <img src="${product.image}" alt="${product.title}">
            <div class="product-title">${product.title}</div>
            <div class="product-price">$${product.price}</div>
            <div class="product-desc">${product.description}</div>
            <button class="btn" onclick="alert('Added ${product.title} to cart!')">Buy Now</button>
        </div>
    `;
}

// Render Products Logic based on Page Type
function renderAllPages() {
    const pageType = document.body.dataset.page;

    // Home Page Rendering (Top 8 items mix)
    if (pageType === 'home') {
        const container = document.getElementById('home-products');
        if (container) {
            const featured = productsData.slice(0, 8);
            container.innerHTML = featured.map(createCardHTML).join('');
        }
    }

    // Main Products Page Rendering (Category Wise Loops)
    if (pageType === 'products') {
        const menContainer = document.getElementById('men-products');
        const womenContainer = document.getElementById('women-products');
        const kidsContainer = document.getElementById('kids-products');

        if (menContainer) {
            const menProducts = productsData.filter(p => p.category === 'men');
            menContainer.innerHTML = menProducts.map(createCardHTML).join('');
        }
        if (womenContainer) {
            const womenProducts = productsData.filter(p => p.category === 'women');
            womenContainer.innerHTML = womenProducts.map(createCardHTML).join('');
        }
        if (kidsContainer) {
            const kidsProducts = productsData.filter(p => p.category === 'kids');
            kidsContainer.innerHTML = kidsProducts.map(createCardHTML).join('');
        }
    }

    // Kids Page Rendering
    if (pageType === 'kids') {
        const kidsPageContainer = document.getElementById('kids-page-products');
        if (kidsPageContainer) {
            const kidsProducts = productsData.filter(p => p.category === 'kids');
            kidsPageContainer.innerHTML = kidsProducts.map(createCardHTML).join('');
        }
    }
}

document.addEventListener('DOMContentLoaded', renderAllPages);