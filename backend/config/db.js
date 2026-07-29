const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();
const connectDb = async () => {
  try {
    const con = await mongoose.connect(process.env.Mongo_url);
    console.log(`Mongodb connected ",${con.connection.host}`);
  } catch (error) {
    console.log("Database not connected ", error.message);
  }
};
module.exports = connectDb;
