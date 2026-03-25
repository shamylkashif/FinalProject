function addRecommendation() {
    const input = document.getElementById("newRec");
    const container = document.querySelector(".recommendations-container"); // add inside the same section
    const value = input.value.trim();

    if (value !== "") {
        // Create a new recommendation card
        const card = document.createElement("div");
        card.className = "recommendation-card";
        card.textContent = `“${value}”`; // optional: add quotes like static ones

        // Append the new card to the recommendations container
        container.appendChild(card);

        showPopup(); // Trigger popup only when a new recommendation is added
        input.value = "";
    }
}

function showPopup() {
    alert("New recommendation added successfully!");
}