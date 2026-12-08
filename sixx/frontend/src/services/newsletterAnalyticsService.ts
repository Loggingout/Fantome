import api from "../utils/api";

export type DigestKind = "weekly" | "monthly";

export interface NewsletterDigestAnalytics {
  kind: DigestKind;
  issuesSent: number;
  emailsSent: number;
  pendingEmails: number;
  lastSentAt: string | null;
}

export interface NewsletterIssueAnalytics {
  key: string;
  kind: DigestKind;
  sendAt: string;
  completedAt: string | null;
  sent: number;
  pending: number;
}

export interface NewsletterAnalytics {
  totalSubscribers: number;
  emailsSent: number;
  pendingEmails: number;
  digests: NewsletterDigestAnalytics[];
  recentIssues: NewsletterIssueAnalytics[];
}

export async function getNewsletterAnalytics(): Promise<NewsletterAnalytics> {
  const response = await api.get<NewsletterAnalytics>("/admin/newsletter/analytics");
  return response.data;
}
