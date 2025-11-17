const spellArea = document.getElementById("spellArea");
const historyDiv = document.getElementById("history"); 
const generateButton = document.getElementById("generateButton");
const resetButton = document.getElementById("resetButton");

function randomColor() {
    return "#" + Math.floor(Math.random() * 16777215).toString(16);
}

generateButton.addEventListener("click", () => {
    let countdown = 3;
    spellArea.style.backgroundColor = "#4b0082"; 
    spellArea.textContent = countdown;

    const timer = setInterval(() => {
        countdown--;
        spellArea.textContent = countdown;

        if (countdown === 0) {
            clearInterval(timer);

            const ingredients = Array.from(
                document.querySelectorAll("#ingredientsList li")
            ).map(li => li.textContent);

            const randomIngredient = 
                ingredients[Math.floor(Math.random() * ingredients.length)];

            const color = randomColor();
            spellArea.textContent = randomIngredient;
            spellArea.style.backgroundColor = color;

            const p = document.createElement("p");
            p.textContent = randomIngredient;
            p.style.backgroundColor = color;
            historyDiv.appendChild(p);
        }
    }, 1000);
});


resetButton.addEventListener("click", () => {
    spellArea.textContent = "Your spell will appear here...";
    spellArea.style.backgroundColor = "white";
});

