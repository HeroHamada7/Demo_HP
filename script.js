
// ==========================================
// THE HP KITCHEN - PURE VEG RESTAURANT
// Menu JavaScript
// ==========================================

// MENU DATA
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

let activeCategory = "All Dishes";
let activeFilter = "all";
let searchTerm = "";


// ==========================================
// DISPLAY CATEGORIES
// ==========================================

function renderCategories() {

    categoryList.innerHTML = categories.map(category => `
        <button
            class="category-btn ${activeCategory === category ? "active" : ""}"
            data-category="${category}"
        >
            ${category}
        </button>
    `).join("");

}


// ==========================================
// DISPLAY DISHES
// ==========================================

function renderDishes() {

    let filteredDishes = dishes.filter(dish => {

        const matchesCategory =
            activeCategory === "All Dishes" ||
            dish.category === activeCategory;

        const matchesSearch =
            dish.name.toLowerCase().includes(searchTerm) ||
            dish.description.toLowerCase().includes(searchTerm) ||
            dish.cuisine.toLowerCase().includes(searchTerm) ||
            dish.category.toLowerCase().includes(searchTerm);

        const matchesFilter =
            activeFilter === "all" ||
            (activeFilter === "popular" && dish.popular) ||
            (activeFilter === "chef" && dish.chef);

        return matchesCategory && matchesSearch && matchesFilter;

    });


    dishGrid.innerHTML = filteredDishes.map(dish => `

        <article class="dish-card">

            <div class="dish-image">

                <img
                    src="${dish.image}"
                    alt="${dish.name}"
                    loading="lazy"
                    onerror="this.src='https://placehold.co/600x400/f8f6ef/10291e?text=The+HP+Kitchen'"
                >

                <div class="veg-indicator">
                    <span></span>
                </div>

                ${
                    dish.chef
                    ? `<span class="dish-badge">CHEF'S SPECIAL</span>`
                    : dish.popular
                    ? `<span class="dish-badge">POPULAR</span>`
                    : ""
                }

            </div>

            <div class="dish-info">

                <p class="dish-category">
                    ${dish.cuisine}
                </p>

                <h3 class="dish-name">
                    ${dish.name}
                </h3>

                <p class="dish-description">
                    ${dish.description}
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

    `).join("");


    // UPDATE DISH COUNT

    dishCount.textContent =
        `${filteredDishes.length} ${filteredDishes.length === 1 ? "Dish" : "Dishes"}`;


    // SHOW EMPTY MESSAGE

    emptyMessage.hidden = filteredDishes.length !== 0;

    dishGrid.style.display =
        filteredDishes.length === 0 ? "none" : "grid";

}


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
// SEARCH FUNCTIONALITY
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

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        this.classList.add("active");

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

initializeMenu();
