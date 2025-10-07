import mongoose from "mongoose";

const passwordSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    url: { type: String, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true }, // still stored, just not entered manually
  },
  { timestamps: true }
);

export default mongoose.model("Password", passwordSchema);
