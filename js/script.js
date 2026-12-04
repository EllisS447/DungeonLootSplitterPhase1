const loot = [];

// Add loot
function addLoot() {
    let name = document.getElementById("lootName").value;
    let lootValue = document.getElementById("lootValue").value;
    let value = Number(lootValue);
    let message = document.getElementById("addMessage");

    if (name === "") {
        message.textContent = "Enter a loot name.";
        return;
    }

    if (lootValue === "" || isNaN(value)) {
        message.textContent = "Enter a valid loot value.";
        return;
    }

    if (value < 0) {
        message.textContent = "Loot value cannot be negative.";
        return;
    }

    loot.push({name: name, value: value});
    message.textContent = "";

    renderLoot();
}

// Display loot
function renderLoot() {
    let list = document.getElementById("lootList");
    let total = 0;

    list.textContent = "";

    for (let i = 0; i < loot.length; i++) {
        let item = document.createElement("li");
        item.textContent = loot[i].name + ": $" + loot[i].value.toFixed(2);
        list.appendChild(item);

        total += loot[i].value;
    }

    document.getElementById("totalLoot").textContent = total.toFixed(2);
    document.getElementById("splitTotal").textContent = total.toFixed(2);
    document.getElementById("lootPerMember").textContent = "Not split";
    document.getElementById("splitMessage").textContent = "";
}

// Split loot
function splitLoot() {
    let partySize = Number(document.getElementById("partySize").value);
    let message = document.getElementById("splitMessage");
    let total = 0;

    document.getElementById("lootPerMember").textContent = "Not split";

    if (partySize < 1 || partySize % 1 !== 0) {
        message.textContent = "Enter a whole number of party members.";
        return;
    }

    if (loot.length === 0) {
        message.textContent = "Add loot first.";
        return;
    }

    for (let i = 0; i < loot.length; i++) {
        total += loot[i].value;
    }

    let lootPerMember = total / partySize;

    document.getElementById("lootPerMember").textContent = "$" + lootPerMember.toFixed(2);
    message.textContent = "";
}

// Event listeners
document.getElementById("addLootButton").addEventListener("click", addLoot);
document.getElementById("splitLootButton").addEventListener("click", splitLoot);
