const mongoose = require("mongoose");

const conversationSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["direct", "group"],
      required: true,
      index: true,
    },

    name: {
      type: String,
      trim: true,
      maxlength: 100,
      default: "",
    },

    participants: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "employees",
        required: true,
      },
    ],

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "employees",
      required: true,
    },

    directKey: {
      type: String,
      sparse: true,
      unique: true,
    },

    lastMessage: {
      text: {
        type: String,
        default: "",
      },
      sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "employees",
        default: null,
      },
      createdAt: {
        type: Date,
        default: null,
      },
    },

    pinnedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "employees",
      },
    ],

    mutedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "employees",
      },
    ],
  },
  {
    timestamps: true,
  },
);

conversationSchema.index({ participants: 1, updatedAt: -1 });

const Conversation = mongoose.model("conversations", conversationSchema);

module.exports = Conversation;
