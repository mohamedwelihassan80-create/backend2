const mongoose = require('mongoose');
const Dotenv = require('dotenv');
Dotenv.config();

async function connectDB() {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("successfully connected");
}

module.exports = connectDB;