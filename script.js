const createCardBtn = document.getElementById("button");
    const cardContainer = document.getElementById("cardContainer");

    let cardCount = 0;

    createCardBtn.addEventListener("click", () => {
        cardCount++;
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
            <h3>Card ${cardCount}</h3>
            <p>This is a sample card.</p>
            <button class="delete-btn">Delete</button>
        `;
        card.querySelector(".delete-btn").addEventListener("click", () => {
            card.remove();
        });

        cardContainer.appendChild(card);
    });