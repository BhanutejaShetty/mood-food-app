let currentMood = "";
let currentIndex = 0;

const data = {
    sad: [
        { food: "Ice Cream 🍨", reason: "Because emotions need sugar 😢", image: "icecream.jpg" },
        { food: "Sipups 🧃", reason: "Cold sip for heavy heart 🥹", image: "sipups.jpg" }
    ],
    angry: [
        { food: "Chat 🌶️", reason: "Spice it out 😡", image: "chaat.jpg" },
        { food: "Gobi Manchuri 🥦", reason: "Crunch the anger 🔥", image: "gobi.jpg" }
    ],
    happy: [
        { food: "Ragi Mudde 🍛", reason: "Comfort food 😄", image: "ragi.jpg" },
        { food: "Amma’s Cha ☕❤️", reason: "Happiness tastes like home 🥹", image: "tea.jpg" }
    ],
    lazy: [
        { food: "Maggi 🍜", reason: "Cooking cancelled 😴", image: "maggi.jpg" },
        { food: "Chips 🍟", reason: "Zero effort snack 😌", image: "chips.jpg" }
    ],
    party: [
        { food: "Pizza 🍕", reason: "Party essential 🥳", image: "pizza.jpg" },
        { food: "Paneer Biryani 🍲", reason: "Celebration food 🎉", image: "paneer.jpg" }
    ],
    sick: [
        { food: "Soup 🥣", reason: "Warm & healing 🤒", image: "soup.jpg" },
        { food: "Tender Coconut 🥥", reason: "Natural energy 💚", image: "coconut.jpg" }
    ]
};

function suggestFood(mood) {
    currentMood = mood;
    currentIndex = 0;
    showFood();
}

function nextFood() {
    if (!currentMood) return;
    currentIndex = (currentIndex + 1) % data[currentMood].length;
    showFood();
}

function showFood() {
    const item = data[currentMood][currentIndex];
    document.getElementById("food").innerText = item.food;
    document.getElementById("reason").innerText = item.reason;
    const img = document.getElementById("foodImage");
    img.src = item.image;
    img.style.display = "block";
}

