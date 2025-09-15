import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URL}/${DB_NAME}`
    );
    console.log(
      `Connection to Data base mongo DB atlas successfull \n DB host : ${connectionInstance.connection.host}`
    );
  } catch (error) {
    console.log("Connection failed!!");
    process.exit(1);
  }
};

export { connectDB };
