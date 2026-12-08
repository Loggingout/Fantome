import mongoose from "mongoose";

const newsletterDigestSettingsSchema = new mongoose.Schema(
  {
    kind: { type: String, enum: ["weekly", "monthly"], required: true, unique: true },
    intro: { type: String, default: "" },
    topics: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const NewsletterDigestSettings = mongoose.model("NewsletterDigestSettings", newsletterDigestSettingsSchema);
