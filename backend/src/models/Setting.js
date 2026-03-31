import mongoose from "mongoose";

const settingSchema = new mongoose.Schema(
  {
    finePerDay: { type: Number, default: 15 }
  },
  { timestamps: true }
);

export const Setting = mongoose.model("Setting", settingSchema);
