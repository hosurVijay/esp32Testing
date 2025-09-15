import mongoose, { Schema } from "mongoose";

const espDataSchema = new Schema(
  {
    temperature: {
      type: Number,
      required: true,
    },
    heartBeat: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

export const EspData = mongoose.model("EspData", espDataSchema);
