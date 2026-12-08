import mongoose from "mongoose";

const newsletterIssueSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    kind: { type: String, enum: ["weekly", "monthly"], required: true },
    sendAt: { type: Date, required: true },
    completedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export const NewsletterIssue = mongoose.model("NewsletterIssue", newsletterIssueSchema);
