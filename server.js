const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Twiggy Genie Backend is running!"
    });
});
const fs = require("fs");

const restaurants = JSON.parse(
    fs.readFileSync("./data/restaurants.json", "utf8")
);

const dishes = JSON.parse(
    fs.readFileSync("./data/dishes.json", "utf8")
);

app.get("/api/restaurants", (req, res) => {
    res.json(restaurants);
});

app.get("/api/dishes", (req, res) => {
    res.json(dishes);
});
   
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});