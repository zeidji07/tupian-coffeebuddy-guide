// ==============================
// Budget Coffee Shop Around TUP Manila
// Module 8.4
// ==============================

// ------------------------------
// Guide Information
// ------------------------------

const guideName = "Budget Coffee Shop Around TUP Manila";
const currentYear = new Date().getFullYear();

let reviewedShops = 0;

const coffeeShops = [
    "Pick Up Coffee",
    "Bo's Coffee",
    "Starbucks"
];

reviewedShops = coffeeShops.length;

// ------------------------------
// Update Guide Name
// ------------------------------

const guideTitle = document.getElementById("guide-name");

if (guideTitle) {
    guideTitle.textContent = guideName;
}

// ------------------------------
// Update Shop Count
// ------------------------------

const shopCount = document.getElementById("shop-count");

if (shopCount) {
    shopCount.textContent = reviewedShops;
}

// ------------------------------
// Update Footer
// ------------------------------

const footer = document.getElementById("footer-copyright");

if (footer) {
    footer.textContent = `© ${currentYear} ${guideName}`;
}

// ==============================
// 1. Rating Label (if / else if / else)
// ==============================

const rating = 4.6;

let ratingLabel;

if (rating >= 4) {
    ratingLabel = "Highly recommended";
}
else if (rating >= 2.5) {
    ratingLabel = "Worth a visit";
}
else {
    ratingLabel = "Only if you're nearby";
}

const ratingResult = document.getElementById("rating-label");

if (ratingResult) {
    ratingResult.textContent = ratingLabel;
}

// ==============================
// 2. Budget Check (&& + ternary)
// ==============================

const priceLevel = 150;
const isOpen = true;

const budgetMessage =
    (priceLevel <= 200 && isOpen)
        ? "Good option right now"
        : "Maybe another time";

const budgetResult = document.getElementById("budget-check");

if (budgetResult) {
    budgetResult.textContent = budgetMessage;
}

// ==============================
// 3. Distance Note (ternary)
// ==============================

const walkingDistance = true;

const distanceMessage =
    walkingDistance
        ? "Walking distance"
        : "Better to commute";

const distanceResult = document.getElementById("distance-note");

if (distanceResult) {
    distanceResult.textContent = distanceMessage;
}

// ==============================
// Console Output
// ==============================

console.log("Guide Name:", guideName);
console.log("Current Year:", currentYear);
console.log("Coffee Shops Reviewed:", reviewedShops);
console.log("Rating:", rating);
console.log("Budget:", budgetMessage);
console.log("Distance:", distanceMessage);