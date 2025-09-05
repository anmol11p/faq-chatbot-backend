import mongoose from "mongoose";
import faqmodel from "../model/faqModel.js";
const connectDb = async () => {
  try {
    const URL = process.env.DBURL;
    await mongoose.connect(URL);
    return "db connection built successfully!";
  } catch (error) {
    return `error while connecting Db: ${error}`;
  }
};

export default connectDb;
