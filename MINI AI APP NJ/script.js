let hunger = 50;

const hungerText = document.getElementById("hunger");
const message = document.getElementById("message");
const cat = document.getElementById("cat");
const food = document.getElementById("food");

function feedCat() {
    if (hunger >= 100) {
        message.textContent = "แมวอิ่มแล้ว 😸";
        return;
    }

    hunger += 10;
    if (hunger > 100) hunger = 100;

    // แสดงอาหาร
    food.classList.remove("hidden");

    // แมวกิน
    cat.classList.add("eating");
    message.textContent = "แมวกำลังกิน 🍣";

    setTimeout(() => {
        food.classList.add("hidden");
        cat.classList.remove("eating");
        hungerText.textContent = hunger;
        message.textContent = "แมวอิ่มขึ้น 😺";
    }, 1200);
}

// ความหิวลดตามเวลา
setInterval(() => {
    hunger -= 2;
    if (hunger < 0) hunger = 0;
    hungerText.textContent = hunger;

    if (hunger <= 20) {
        message.textContent = "แมวหิว 😿";
    }
}, 4000);
