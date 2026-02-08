//Lab 3
//Jaeden Salandanan 101324631

const mongoose = require("mongoose");

const RestaurantSchema = new mongoose.Schema({
    address: {
        building: String,
        coord: [Number],
        street: String,
        zipcode: String
    },
    borough: String,
    cuisine: String,
    grades: [
        {
            date: Date,
            grade: String,
            score: Number
        }
    ],
    name: String,
    restaurant_id: String,
    city: String
});

module.exports = mongoose.model("Restaurant", RestaurantSchema);
