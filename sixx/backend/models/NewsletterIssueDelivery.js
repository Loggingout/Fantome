import mongoose from "mongoose";

const newsletterIssueDeliverySchema = new mongoose.Schema(
  {
    issueKey: { type: String, required: true },
    subscriber: { type: mongoose.Schema.Types.ObjectId, ref: "NewsletterSubscriber", required: true },
    status: { type: String, enum: ["pending", "sent"], default: "pending" },
    attempts: { type: Number, default: 0 },
    sentAt: { type: Date, default: null },
    lastError: { type: String, default: "" },
  },
  { timestamps: true }
);

newsletterIssueDeliverySchema.index({ issueKey: 1, subscriber: 1 }, { unique: true });

export const NewsletterIssueDelivery = mongoose.model("NewsletterIssueDelivery", newsletterIssueDeliverySchema);
