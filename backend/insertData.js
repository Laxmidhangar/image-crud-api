import mongoose from "mongoose";
import dotenv from "dotenv";
import fs from "fs";
import Image from "./models/Image.js";

dotenv.config();

const data = JSON.parse(
  fs.readFileSync("./data/images.json", "utf-8")
);

const insertData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Image.deleteMany();

    await Image.insertMany(data);

    console.log("Images inserted successfully");

    await mongoose.disconnect();
  } catch (error) {
    console.log("Error:", error);
  }
};

insertData();