
// array [] -- object {}

const categories = [
    {
        image: "../images/breakfast.png",
        name: "Breakfast"
    },
    {
        image: "../images/vegan.png",
        name: "Vegan"
    },
    {
        image: "../images/meat.png",
        name: "Meat"
    },
    {
        image: "../images/dessert.png",
        name: "Desert"
    },
    {
        image: "../images/lunch.png",
        name: "Lunch"
    },
    {
        image: "../images/chocolate.png",
        name: "Chocolate"
    },
]
const categoriesBottom = document.querySelector(".categories-bottom");
categoriesBottom.innerHTML = "";
for (const category of categories) {
    categoriesBottom.innerHTML += `
            <div class="category-card">
             <img src="${category.image}" alt="${category.image}">
             <p>${category.name}</p>
            </div>`
}

const cards = [
    {
        image: "../images/burger.png",
        name: "Big and Juicy Wagyu Beef Cheeseburger",
        text: "Snack",
        like: "../images/redlike.svg"
    },
    {
        image: "../images/fresh.png",
        name: "Fresh Lime Roasted Salmon with Ginger Sauce",
        text: "fish",
        like: "../images/graylike.svg"
    },
    {
        image: "../images/strawberry.png",
        name: "Strawberry Oatmeal Pancake with Honey Syrup",
        text: "Breakfast",
        like: "../images/graylike.svg"
    },
    {
        image: "../images/fresh2.png",
        name: "Fresh and Healthy Mixed Mayonnaise Salad",
        text: "Healthy",
        like: "../images/redlike.svg"
    },
    {
        image: "../images/meatball.png",
        name: "Chicken Meatballs with Cream Cheese",
        text: "Meat",
        like: "../images/graylike.svg"
    },
    {
        image: "../images/pancake.png",
        name: "Fruity Pancake with Orange & Blueberry   r",
        text: "Western",
        like: "../images/graylike.svg"
    },
    {
        image: "../images/onepot.png",
        name: "The Best Easy One Pot Chicken and Rice",
        text: "Sweet",
        like: "../images/redlike.svg"
    },
    {
        image: "../images/pasta.png",
        name: "Big and Juicy Wagyu Beef Cheeseburger",
        text: "Snack",
        like: "../images/graylike.svg"
    },
    {
        image: "../images/meatball.png",
        name: "Chicken Meatballs with Cream Cheese",
        text: "noodles",
        like: "../images/graylike.svg"
    }
];

const cardsBottom = document.querySelector(".recipes-cards");
cardsBottom.innerHTML = "";

for (const card of cards) {
    const cardDiv = document.createElement("div");
    cardDiv.classList.add("r-card");

    cardDiv.innerHTML =
        `<div class="rate-like">
            <img src="${card.like}" alt="">
        </div>
        <div class="card-top">
            <img src="${card.image}" alt="">
        </div>
        <div class="card-bottom">
            <h3>${card.name}</h3>
            <div class="small-btn">
                <span><img src="../images/time.svg" alt="">30 Minutes</span>
                <span><img src="../images/spun.svg" alt="">${card.text}</span>
            </div>
        </div>`
        ;

    cardsBottom.appendChild(cardDiv);

    // Навешиваем клик на лайк
    const likeImg = cardDiv.querySelector(".rate-like img");
    likeImg.addEventListener("click", () => {
        // меняем src на красное или серое
        likeImg.src = likeImg.src.includes("redlike.svg")
            ? "../images/graylike.svg"
            : "../images/redlike.svg";
    });
}
const posts = [
    "../images/insta1.png",
    "../images/insta2.png",
    "../images/insta3.png",
    "../images/insta4.png",
];
const instagram = document.querySelector(".instagram-cards");
for (const post of posts) {
    instagram.innerHTML += `<img src="${post}" alt="">`
}