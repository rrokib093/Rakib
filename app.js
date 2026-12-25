let data = JSON.parse(localStorage.getItem("messData")) || { members: [], bazaar: [] };

function saveData() {
    localStorage.setItem("messData", JSON.stringify(data));
    render();
}

function addMember() {
    const name = document.getElementById("memberName").value.trim();
    const deposit = Number(document.getElementById("memberDeposit").value) || 0;
    if (!name) return alert("সদস্যের নাম লিখুন");
    
    data.members.push({
        id: Date.now(),
        name,
        present: true,
        meals: 1,
        deposit
    });
    
    document.getElementById("memberName").value = "";
    document.getElementById("memberDeposit").value = "0";
    saveData();
}

function togglePresent(id) {
    const m = data.members.find(x => x.id === id);
    if (m) m.present = !m.present;
    saveData();
}

function changeMeal(id, delta) {
    const m = data.members.find(x => x.id === id);
    if (m) m.meals = Math.max(0, m.meals + delta);
    saveData();
}

function deleteMember(id) {
    data.members = data.members.filter(x => x.id !== id);
    saveData();
}

function addBazaar() {
    const date = document.getElementById("bazaarDate").value || "তারিখ নেই";
    const item = document.getElementById("bazaarItem").value.trim();
    const cost = Number(document.getElementById("bazaarCost").value) || 0;
    
    if (!item || cost <= 0) return alert("বিবরণ ও সঠিক টাকা লিখুন");
    
    data.bazaar.unshift({ date, item, cost });
    document.getElementById("bazaarItem").value = "";
    document.getElementById("bazaarCost").value = "";
    saveData();
}

function render() {
    const totalMeals = data.members.reduce((s, m) => s + m.meals, 0);
    const totalBazaar = data.bazaar.reduce((s, b) => s + b.cost, 0);
    const rate = totalMeals > 0 ? totalBazaar / totalMeals : 0;

    document.getElementById("totalMembers").textContent = data.members.length;
    document.getElementById("totalMeals").textContent = totalMeals;
    document.getElementById("totalBazaar").textContent = totalBazaar + " ৳";
    document.getElementById("mealRate").textContent = rate.toFixed(2) + " ৳";

    document.getElementById("bazaarList").innerHTML = data.bazaar
        .map(b => `<li>${b.date} — ${b.item}: <strong>${b.cost} ৳</strong></li>`)
        .join("");

    document.getElementById("memberTable").innerHTML = data.members.map(m => {
        const cost = m.meals * rate;
        const balance = m.deposit - cost;
        return `<tr>
            <td>${m.name}</td>
            <td><button class="btn-small ${m.present ? "btn-yes" : "btn-no"}" onclick="togglePresent(${m.id})">${m.present ? "হ্যাঁ" : "না"}</button></td>
            <td>
                <button class="btn-small" onclick="changeMeal(${m.id}, -1)">-</button>
                ${m.meals}
                <button class="btn-small" onclick="changeMeal(${m.id}, 1)">+</button>
            </td>
            <td>${m.deposit}</td>
            <td>${cost.toFixed(1)}</td>
            <td style="color:${balance >= 0 ? "green" : "red"}">${balance.toFixed(1)}</td>
            <td><button class="btn-small btn-danger" onclick="deleteMember(${m.id})">✕</button></td>
        </tr>`;
    }).join("");
}

render();
