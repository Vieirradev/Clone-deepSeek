import mongoose, { mongo } from "mongoose";
import { Content } from "next/font/google";
const ChatSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    messages: [
      {
        role: { type: String, required: true },
        content: { type: String, required: true },
        timestamp: { type: Number, required: true },

      }
    ],
    userID: {type: String, required: true},
  },
  { timestamps: true}
);

const Chat = mongoose.models.Chat || mongoose.model("Chat", ChatSchema)

export default Chat;