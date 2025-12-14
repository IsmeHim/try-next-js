import mongoose from "mongoose";

const TodoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    done: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// ใช้ mongoose.models กัน re-compile ตอน hot-reload
export default mongoose.models.Todo || mongoose.model("Todo", TodoSchema);
