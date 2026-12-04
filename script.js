// ==============================
// Budget Coffee Shop Around TUP Manila
// Module 8.3
// ==============================

// Guide information
const guideName = "Budget Coffee Shop Around TUP Manila";
const currentYear = new Date().getFullYear();

// Running count
let reviewedShops = 0;

// Coffee shops in this guide
const coffeeShops = [
    "Pick Up Coffee",
    "Bo's Coffee",
    "Starbucks"
];

// Compute the total number of coffee shops
reviewedShops = coffeeShops.length;

// ==============================
// Update Guide Name
// ==============================

const guideTitle = document.getElementById("guide-name");

if (guideTitle) {
    guideTitle.textContent = guideName;
}

// ==============================
// Update Shop Count
// ==============================

const shopCount = document.getElementById("shop-count");

if (shopCount) {
    shopCount.textContent = reviewedShops;
}

// ==============================
// Update Footer
// ==============================

const footer = document.getElementById("footer-copyright");

if (footer) {
    footer.textContent = `© ${currentYear} ${guideName}`;
}

// ==============================
// Console Output
// ==============================

console.log("Guide Name:", guideName);
console.log("Current Year:", currentYear);
console.log("Coffee Shops Reviewed:", reviewedShops);