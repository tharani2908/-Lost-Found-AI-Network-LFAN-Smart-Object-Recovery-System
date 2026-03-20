const API = "http://localhost:3000";

function reportLost() {
    fetch(API + "/lost", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name: lostItem.value,
            desc: lostDesc.value,
            loc: lostLoc.value
        })
    }).then(() => alert("Lost item added"));
}

function reportFound() {
    fetch(API + "/found", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name: foundItem.value,
            desc: foundDesc.value,
            loc: foundLoc.value
        })
    }).then(() => alert("Found item added"));
}

function loadMatches() {
    fetch(API + "/match")
    .then(res => res.json())
    .then(data => {
        results.innerHTML = "";
        data.forEach(m => {
            let li = document.createElement("li");
            li.textContent = m;
            results.appendChild(li);
        });
    });
}

setInterval(loadMatches, 3000);
