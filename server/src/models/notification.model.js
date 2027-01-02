const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "employees",
      required: true,
      index: true,
    },

    actor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "employees",
      default: null,
    },

    category: {
      type: String,
      enum: ["tasks", "team", "departments"],
      required: true,
      index: true,
    },

    type: {
      type: String,
      enum: [
        "task_assigned",
        "task_status_updated",
        "task_reassigned",
        "department_created",
        "department_updated",
        "department_assigned",
        "team_member_added",
      ],
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },

    entityType: {
      type: String,
      enum: ["task", "department", "employee", null],
      default: null,
    },

    entityId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },

    isRead: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  {
    timestamps: true,
  },
);

notificationSchema.index({ recipient: 1, isRead: 1, createdAt: -1 });
notificationSchema.index({ recipient: 1, category: 1, createdAt: -1 });

const Notification = mongoose.model("notifications", notificationSchema);

module.exports = Notification;
