import mongoose from "mongoose";

const TextEntrySchema = new mongoose.Schema({
  text: { type: String, required: true },
  status: { type: Boolean, default: false }
});

const ListSchema = new mongoose.Schema({
  title: { type: String, required: true },

  // 🔑 link to specific user
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  entries: [TextEntrySchema]
});

export default mongoose.model("List", ListSchema);