let currentMood = "";
let currentIndex = 0;

const data = {
    sad: [
        {
            food: "Ice Cream 🍨",
            reason: "Because emotions need sugar 😢",
            image: "images/icecream.jpg"
        },
        {
            food: "Sipups 🧃",
            reason: "Sometimes you just need a cold sip 🥹",
            image: "images/sipups.jpg"
        }
    ],

    angry: [
        {
            food: "Chat Items 🌶️",
            reason: "Spice it out before you shout it out 😡",
            image: "images/chaat.jpg"
        },
        {
            food: "Gobi Manchuri 🥦",
            reason: "Crunch the anger away 🔥",
            image: "images/gobi.jpg"
        }
    ],

    happy: [
        {
            food: "Ragi Mudde 🍛",
            reason: "True happiness loves comfort food 😄",
            image: "images/ragi.jpg"
        },
        {
            food: "Amma’s Cha ☕❤️",
            reason: "Because happiness tastes like home 🥹",
            image: "images/tea.jpg"
        }
    ],

    lazy: [
        {
            food: "Maggi 🍜",
            reason: "Because cooking is cancelled today 😴",
            image: "images/maggi.jpg"
        },
        {
            food: "Chips 🍟",
            reason: "Zero effort, full crunch 😌",
            image: "images/chips.jpg"
        }
    ],

    party: [
        {
            food: "Pizza 🍕",
            reason: "Party without pizza is illegal 🥳",
            image: "images/pizza.jpg"
        },
        {
            food: "Paneer Biryani 🍲",
            reason: "Because celebrations need something special 🎉",
            image: "images/paneer.jpg"
        }
    ],

    sick: [
        {
            food: "Soup 🥣",
            reason: "Warm, light and healing 🤒",
            image: "images/soup.jpg"
        },
        {
            food: "Tender Coconut 🥥",
            reason: "Nature’s energy drink 💚",
            image: "images/coconut.jpg"
        }
    ]
};

// called when mood button is clicked
function suggestFood(mood) {
    currentMood = mood;
    currentIndex = 0;
    showFood();
}

// called when image is clicked
function nextFood() {
    if (!currentMood) return;

    currentIndex++;
    if (currentIndex >= data[currentMood].length) {
        currentIndex = 0;
    }
    showFood();
}

// display food
function showFood() {
    const item = data[currentMood][currentIndex];

    document.getElementById("food").innerText = item.food;
    document.getElementById("reason").innerText = item.reason;

    const img = document.getElementById("foodImage");
    img.src = item.image;
    img.style.display = "block";
}
