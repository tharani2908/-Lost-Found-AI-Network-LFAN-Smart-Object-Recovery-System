const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let lostItems = [];
let foundItems = [];

// Add lost item
app.post("/lost", (req, res) => {
    lostItems.push(req.body);
    res.send("Lost item added");
});

// Add found item
app.post("/found", (req, res) => {
    foundItems.push(req.body);
    res.send("Found item added");
});

// Match logic
app.get("/match", (req, res) => {
    let matches = [];

    lostItems.forEach(l => {
        foundItems.forEach(f => {
            if (
                l.name.toLowerCase() === f.name.toLowerCase() &&
                l.loc.toLowerCase() === f.loc.toLowerCase()
            ) {
                matches.push(
                    `Match Found: ${l.name} at ${l.loc}`
                );
            }
        });
    });

    res.json(matches);
});

app.listen(3000, () => console.log("Server running on port 3000"));
