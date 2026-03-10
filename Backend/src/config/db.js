const mongoose = require("mongoose");

const connectedDB = async () => {
  try {
    let res = await mongoose.connect(process.env.MONGODB_URL);
    console.log(`MongoDB connected: ${res.connection.host}`);
  } catch (error) {
    console.log(`error while connecting db`);
  }
};

module.exports = connectedDB;
