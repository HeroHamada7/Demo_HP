
"use strict";

// ==========================================
// THE HP KITCHEN
// PURE VEGETARIAN RESTAURANT
// MENU JAVASCRIPT
// ==========================================


// ==========================================
// MENU DATA
// ==========================================

const dishes = [

    {
        id: 1,
        name: "Paneer Tikka",
        category: "Starters",
        cuisine: "Indian",
        description: "Soft paneer cubes marinated in aromatic spices and grilled to perfection.",
        price: 220,
        image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600",
        popular: true,
        chef: true
    },

    {
        id: 2,
        name: "Veg Spring Rolls",
        category: "Starters",
        cuisine: "Chinese",
        description: "Crispy golden rolls filled with fresh vegetables and oriental seasoning.",
        price: 160,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600",
        popular: true,
        chef: false
    },

    {
        id: 3,
        name: "Hara Bhara Kebab",
        category: "Starters",
        cuisine: "Indian",
        description: "Delicious spinach and green pea kebabs served with mint chutney.",
        price: 190,
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600",
        popular: false,
        chef: true
    },

    {
        id: 4,
        name: "Veg Manchurian",
        category: "Starters",
        cuisine: "Chinese",
        description: "Vegetable dumplings tossed in a spicy Indo-Chinese sauce.",
        price: 180,
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600",
        popular: true,
        chef: false
    },

    {
        id: 5,
        name: "Paneer Butter Masala",
        category: "Main Course",
        cuisine: "Indian",
        description: "Paneer cooked in a rich, creamy tomato and butter gravy.",
        price: 280,
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600",
        popular: true,
        chef: true
    },

    {
        id: 6,
        name: "Dal Makhani",
        category: "Main Course",
        cuisine: "Indian",
        description: "Slow-cooked black lentils with butter, cream and traditional spices.",
        price: 240,
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600",
        popular: true,
        chef: false
    },

    {
        id: 7,
        name: "Veg Biryani",
        category: "Rice & Biryani",
        cuisine: "Indian",
        description: "Fragrant basmati rice cooked with fresh vegetables and aromatic spices.",
        price: 220,
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600",
        popular: true,
        chef: true
    },

    {
        id: 8,
        name: "Veg Fried Rice",
        category: "Rice & Biryani",
        cuisine: "Chinese",
        description: "Wok-tossed rice with fresh vegetables and Chinese seasoning.",
        price: 180,
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600",
        popular: false,
        chef: false
    },

    {
        id: 9,
        name: "White Sauce Pasta",
        category: "Continental",
        cuisine: "Continental",
        description: "Creamy pasta with herbs, vegetables and a delicious white sauce.",
        price: 250,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
        popular: true,
        chef: false
    },

    {
        id: 10,
        name: "Veg Hakka Noodles",
        category: "Continental",
        cuisine: "Chinese",
        description: "Classic stir-fried noodles with crunchy vegetables and sauces.",
        price: 190,
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600",
        popular: false,
        chef: true
    },

    {
        id: 11,
        name: "Chocolate Brownie",
        category: "Desserts",
        cuisine: "Continental",
        description: "Rich chocolate brownie served as a delightful sweet treat.",
        price: 150,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600",
        popular: true,
        chef: false
    },

    {
        id: 12,
        name: "Gulab Jamun",
        category: "Desserts",
        cuisine: "Indian",
        description: "Soft golden milk dumplings soaked in fragrant sugar syrup.",
        price: 100,
        image: "https://images.unsplash.com/photo-1666190092159-5f2d5a4e1c9a?w=600",
        popular: true,
        chef: false
    },

    {
        id: 13,
        name: "Fresh Lime Soda",
        category: "Beverages",
        cuisine: "Beverages",
        description: "Refreshing lime drink served chilled, sweet or salted.",
        price: 80,
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=600",
        popular: false,
        chef: false
    },

    {
        id: 14,
        name: "Cold Coffee",
        category: "Beverages",
        cuisine: "Beverages",
        description: "Smooth chilled coffee blended with milk and a creamy finish.",
        price: 130,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600",
        popular: true,
        chef: false
    }

];


// ==========================================
// MENU CATEGORIES
// ==========================================

const categories = [
    "All Dishes",
    "Starters",
    "Main Course",
    "Rice & Biryani",
    "Continental",
    "Desserts",
    "Beverages"
];


// ==========================================
// DOM ELEMENTS
// ==========================================

const dishGrid = document.getElementById("dishGrid");

const categoryList = document.getElementById("categoryList");

const categoryTitle = document.getElementById("categoryTitle");

const dishCount = document.getElementById("dishCount");

const searchInput = document.getElementById("searchInput");

const emptyMessage = document.getElementById("emptyMessage");

const filterButtons = document.querySelectorAll(".filter-btn");


// ==========================================
// APPLICATION STATE
// ==========================================

let activeCategory = "All Dishes";

let activeFilter = "all";

let searchTerm = "";


// ==========================================
// SAFE HTML ESCAPING
// ==========================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });

}


// ==========================================
// DISPLAY CATEGORIES
// ==========================================

function renderCategories() {

    categoryList.innerHTML = categories.map(category => {

        const safeCategory = escapeHTML(category);

        const isActive = activeCategory === category;

        return `
            <button
                type="button"
                class="category-btn ${isActive ? "active" : ""}"
                data-category="${safeCategory}"
                aria-pressed="${isActive}"
            >
                ${safeCategory}
            </button>
        `;

    }).join("");

}


// ==========================================
// FILTER DISHES
// ==========================================

function getFilteredDishes() {

    return dishes.filter(dish => {

        const matchesCategory =
            activeCategory === "All Dishes" ||
            dish.category === activeCategory;


        const searchableText = [

            dish.name,
            dish.description,
            dish.cuisine,
            dish.category

        ].join(" ").toLowerCase();


        const matchesSearch =
            searchableText.includes(searchTerm);


        const matchesFilter =
            activeFilter === "all" ||
            (
                activeFilter === "popular" &&
                dish.popular
            ) ||
            (
                activeFilter === "chef" &&
                dish.chef
            );


        return (
            matchesCategory &&
            matchesSearch &&
            matchesFilter
        );

    });

}


// ==========================================
// DISPLAY DISHES
// ==========================================

function renderDishes() {

    const filteredDishes = getFilteredDishes();


    dishGrid.innerHTML = filteredDishes.map(dish => {

        const name = escapeHTML(dish.name);

        const description = escapeHTML(dish.description);

        const cuisine = escapeHTML(dish.cuisine);

        const image = escapeHTML(dish.image);


        let badge = "";

        if (dish.chef) {

            badge = `<span class="dish-badge">CHEF'S SPECIAL</span>`;

        } else if (dish.popular) {

            badge = `<span class="dish-badge">POPULAR</span>`;

        }


        return `

            <article class="dish-card">

                <div class="dish-image">

                    <img
                        src="${image}"
                        alt="${name}"
                        loading="lazy"
                        decoding="async"
                    >

                    <div class="veg-indicator" aria-label="Vegetarian">
                        <span></span>
                    </div>

                    ${badge}

                </div>


                <div class="dish-info">

                    <p class="dish-category">
                        ${cuisine}
                    </p>

                    <h3 class="dish-name">
                        ${name}
                    </h3>

                    <p class="dish-description">
                        ${description}
                    </p>

                    <div class="dish-bottom">

                        <span class="dish-price">
                            ₹${dish.price}
                            <small> / plate</small>
                        </span>

                        <span class="dish-type">
                            PURE VEG
                        </span>

                    </div>

                </div>

            </article>

        `;

    }).join("");


    // UPDATE DISH COUNT

    const count = filteredDishes.length;

    dishCount.textContent =
        `${count} ${count === 1 ? "Dish" : "Dishes"}`;


    // EMPTY STATE

    emptyMessage.hidden = count !== 0;

    dishGrid.hidden = count === 0;

}


// ==========================================
// IMAGE FALLBACK
// ==========================================

dishGrid.addEventListener("error", function(event) {

    const image = event.target;

    if (
        image.tagName === "IMG" &&
        !image.dataset.fallback
    ) {

        image.dataset.fallback = "true";

        image.src =
            "https://placehold.co/600x400/f8f6ef/10291e?text=The+HP+Kitchen";

    }

}, true);


// ==========================================
// CATEGORY CLICK
// ==========================================

categoryList.addEventListener("click", function(event) {

    const button = event.target.closest(".category-btn");

    if (!button) return;


    activeCategory = button.dataset.category;

    categoryTitle.textContent = activeCategory;


    renderCategories();

    renderDishes();

});


// ==========================================
// SEARCH
// ==========================================

searchInput.addEventListener("input", function() {

    searchTerm = this.value.trim().toLowerCase();

    renderDishes();

});


// ==========================================
// FILTER BUTTONS
// ==========================================

filterButtons.forEach(button => {

    button.addEventListener("click", function() {


        // UPDATE ACTIVE BUTTON

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

            btn.setAttribute("aria-pressed", "false");

        });


        this.classList.add("active");

        this.setAttribute("aria-pressed", "true");


        // UPDATE FILTER

        activeFilter = this.dataset.filter;


        renderDishes();

    });

});


// ==========================================
// INITIALIZE MENU
// ==========================================

function initializeMenu() {

    renderCategories();

    renderDishes();

    categoryTitle.textContent = "All Dishes";

}


// START APPLICATION

initializeMenu();
