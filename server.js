const express = require("express");
const mongoose = require("mongoose");
const Restaurant = require("./models/Restaurant");
const app = express();

app.use(express.json());

mongoose.connect("mongodb+srv://101324631_db_user:ElRZXTGLyKjO33tl@comp3123assigment1.azshll8.mongodb.net/lab3_restaurant_database")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

app.get("/restaurants", async (req, res) => {
    try {
        const sortOrder = req.query.sortBy === "DESC" ? -1 : 1;

        const restaurants = await Restaurant.find({}, {
            restaurant_id: 1,
            name: 1,
            cuisines: "$cuisine",
            city: 1
        }).sort({ restaurant_id: sortOrder });

        res.json(restaurants);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/restaurants/cuisine", async (req, res) => {
    try {
        const cuisines = req.query.types.split(",");

        const restaurants = await Restaurant.find(
            { cuisine: { $in: cuisines } },
            {
                restaurant_id: 1,
                name: 1,
                cuisine: 1,
                city: 1
            }
        );

        res.json(restaurants);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.get("/restaurants/Delicatessen", async (req, res) => {
    try {
        const restaurants = await Restaurant.find(
            {
                cuisine: "Delicatessen",
                city: { $ne: "Brooklyn" }
            },
            {
                _id: 0,
                name: 1,
                cuisine: 1,
                city: 1
            }
        ).sort({ name: 1 });

        res.json(restaurants);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.listen(3000, () => console.log("Server running on port 3000"));
