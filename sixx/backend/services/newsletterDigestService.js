import { Blog } from "../models/Blog.js";
import { NewsletterIssue } from "../models/NewsletterIssue.js";
import { NewsletterDigestSettings } from "../models/NewsletterDigestSettings.js";
import { NewsletterIssueDelivery } from "../models/NewsletterIssueDelivery.js";
import { NewsletterSubscriber } from "../models/NewsletterSubscriber.js";
import emailService from "./emailService.js";

// Issues go out from this UTC hour; the publisher cron retries within the same day.
const SEND_HOUR_UTC = 9;
const FRIDAY = 5;
const MAX_ATTEMPTS = 3;

const DIGESTS = {
  weekly: {
    label: "Fantome Tech Brief",
    frequency: "Weekly",
    intro: "This week in technology, from the Fantome team.",
    topics: [
      "Top technology stories",
      "Industry trends",
      "AI developments",
      "Cybersecurity news",
      "Notable software releases",
    ],
    includesArticles: false,
  },
  monthly: {
    label: "Fantome Company Updates",
    frequency: "Monthly",
    intro: "What is new at Fantome this month.",
    topics: ["New products", "Feature releases", "Company milestones", "Case studies"],
    includesArticles: true,
  },
};

const utcDateKey = (date) => date.toISOString().slice(0, 10);
const utcMonthKey = (date) => date.toISOString().slice(0, 7);

export function getDueIssues(now) {
  if (now.getUTCDay() !== FRIDAY || now.getUTCHours() < SEND_HOUR_UTC) return [];

  const due = [{ kind: "weekly", key: `weekly-${utcDateKey(now)}` }];
  // Days 1-7 of the month on a Friday is the first Friday.
  if (now.getUTCDate() <= 7) due.push({ kind: "monthly", key: `monthly-${utcMonthKey(now)}` });
  return due;
}

function previousMonthRange(date) {
  return {
    start: new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() - 1, 1)),
    end: new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1)),
  };
}

async function resolveDigestConfig(kind) {
  const defaults = DIGESTS[kind];
  const saved = await NewsletterDigestSettings.findOne({ kind }).lean();
  if (!saved) return defaults;
  return { ...defaults, intro: saved.intro, topics: saved.topics };
}

async function buildDigest(issue) {
  const config = await resolveDigestConfig(issue.kind);
  const siteBase = (process.env.FRONTEND_URL || "https://fantometechnologies.com").replace(/\/+$/, "");

  let articles = null;
  if (config.includesArticles) {
    const { start, end } = previousMonthRange(issue.sendAt);
    const posts = await Blog.find({ published: true, publishedAt: { $gte: start, $lt: end } })
      .sort({ publishedAt: -1 })
      .select("title slug excerpt")
      .lean();
    articles = posts.map((post) => ({
      title: post.title,
      excerpt: post.excerpt || "",
      url: `${siteBase}/blog/${encodeURIComponent(post.slug || String(post._id))}`,
    }));
  }

  const month = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }).format(
    issue.sendAt
  );
  const subject =
    issue.kind === "weekly"
      ? `${config.label} · ${utcDateKey(issue.sendAt)}`
      : `${config.label} · ${month}`;

  return {
    subject,
    label: config.label,
    frequency: config.frequency,
    intro: config.intro,
    topics: config.topics,
    articles,
  };
}

async function sendIssue(issue) {
  const digest = await buildDigest(issue);
  const subscribers = await NewsletterSubscriber.find({ unsubscribedAt: null }).select("_id email unsubscribeToken");
  const records = await NewsletterIssueDelivery.find({ issueKey: issue.key }).lean();
  const recordBySubscriber = new Map(records.map((record) => [String(record.subscriber), record]));

  let outstanding = 0;
  for (const subscriber of subscribers) {
    const record = recordBySubscriber.get(String(subscriber._id));
    if (record?.status === "sent" || (record?.attempts ?? 0) >= MAX_ATTEMPTS) continue;

    const filter = { issueKey: issue.key, subscriber: subscriber._id };
    try {
      await emailService.sendNewsletterDigest({
        to: subscriber.email,
        digest,
        unsubscribeUrl: emailService.createUnsubscribeUrl(subscriber.unsubscribeToken),
      });
      await NewsletterIssueDelivery.updateOne(
        filter,
        { $set: { status: "sent", sentAt: new Date(), lastError: "" }, $inc: { attempts: 1 } },
        { upsert: true }
      );
    } catch (error) {
      outstanding += 1;
      console.error(`${issue.key} delivery failed for ${subscriber.email}:`, error.message);
      await NewsletterIssueDelivery.updateOne(
        filter,
        { $set: { status: "pending", lastError: error.message }, $inc: { attempts: 1 } },
        { upsert: true }
      );
    }
  }

  if (outstanding === 0) {
    issue.completedAt = new Date();
    await issue.save();
  }
}

function validationError(message, status = 400) {
  const error = new Error(message);
  error.status = status;
  return error;
}

function assertKind(kind) {
  if (!DIGESTS[kind]) throw validationError("Unknown newsletter digest.", 404);
}

async function describeDigest(kind) {
  const config = await resolveDigestConfig(kind);
  return {
    kind,
    label: config.label,
    frequency: config.frequency,
    intro: config.intro,
    topics: config.topics,
    includesArticles: config.includesArticles,
  };
}

export function listDigestSettings() {
  return Promise.all(Object.keys(DIGESTS).map(describeDigest));
}

export async function updateDigestSettings(kind, { intro, topics }) {
  assertKind(kind);

  const cleanIntro = String(intro ?? "").trim();
  if (cleanIntro.length === 0 || cleanIntro.length > 200) {
    throw validationError("Intro must be between 1 and 200 characters.");
  }
  if (!Array.isArray(topics)) throw validationError("Topics must be a list.");

  const cleanTopics = topics.map((topic) => String(topic ?? "").trim()).filter(Boolean);
  if (cleanTopics.length === 0 || cleanTopics.length > 10) {
    throw validationError("Add between 1 and 10 topics.");
  }
  if (cleanTopics.some((topic) => topic.length > 120)) {
    throw validationError("Each topic must be 120 characters or fewer.");
  }

  await NewsletterDigestSettings.updateOne(
    { kind },
    { $set: { intro: cleanIntro, topics: cleanTopics } },
    { upsert: true }
  );
  return describeDigest(kind);
}

export async function previewDigest(kind) {
  assertKind(kind);
  return buildDigest({ kind, sendAt: new Date() });
}

let isDelivering = false;

export async function deliverNewsletterDigests(now = new Date()) {
  if (isDelivering) return;
  isDelivering = true;
  try {
    for (const { kind, key } of getDueIssues(now)) {
      const issue = await NewsletterIssue.findOneAndUpdate(
        { key },
        { $setOnInsert: { kind, sendAt: now } },
        { new: true, upsert: true, setDefaultsOnInsert: true }
      );
      if (!issue.completedAt) await sendIssue(issue);
    }
  } finally {
    isDelivering = false;
  }
}
