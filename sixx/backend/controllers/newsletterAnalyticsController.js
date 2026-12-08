import { NewsletterIssue } from "../models/NewsletterIssue.js";
import { NewsletterIssueDelivery } from "../models/NewsletterIssueDelivery.js";
import { NewsletterSubscriber } from "../models/NewsletterSubscriber.js";

const DIGEST_KINDS = ["weekly", "monthly"];
const RECENT_ISSUE_LIMIT = 10;

export async function getNewsletterAnalytics(_req, res) {
  try {
    const [totalSubscribers, issues, deliveryCounts] = await Promise.all([
      NewsletterSubscriber.countDocuments({ unsubscribedAt: null }),
      NewsletterIssue.find().sort({ sendAt: -1 }).lean(),
      NewsletterIssueDelivery.aggregate([
        { $group: { _id: { issueKey: "$issueKey", status: "$status" }, count: { $sum: 1 } } },
      ]),
    ]);

    const countsByKey = new Map();
    for (const { _id, count } of deliveryCounts) {
      const entry = countsByKey.get(_id.issueKey) ?? { sent: 0, pending: 0 };
      if (_id.status === "sent") entry.sent = count;
      else entry.pending = count;
      countsByKey.set(_id.issueKey, entry);
    }

    const toIssueRow = (issue) => {
      const counts = countsByKey.get(issue.key) ?? { sent: 0, pending: 0 };
      return {
        key: issue.key,
        kind: issue.kind,
        sendAt: issue.sendAt,
        completedAt: issue.completedAt,
        sent: counts.sent,
        pending: counts.pending,
      };
    };

    const digests = DIGEST_KINDS.map((kind) => {
      const rows = issues.filter((issue) => issue.kind === kind).map(toIssueRow);
      const completed = rows.filter((row) => row.completedAt);
      return {
        kind,
        issuesSent: completed.length,
        emailsSent: rows.reduce((total, row) => total + row.sent, 0),
        pendingEmails: rows.reduce((total, row) => total + row.pending, 0),
        lastSentAt: completed[0]?.sendAt ?? null,
      };
    });

    return res.status(200).json({
      totalSubscribers,
      emailsSent: digests.reduce((total, digest) => total + digest.emailsSent, 0),
      pendingEmails: digests.reduce((total, digest) => total + digest.pendingEmails, 0),
      digests,
      recentIssues: issues.slice(0, RECENT_ISSUE_LIMIT).map(toIssueRow),
    });
  } catch (error) {
    console.error("getNewsletterAnalytics error:", error);
    return res.status(500).json({ message: "Unable to retrieve newsletter analytics." });
  }
}
