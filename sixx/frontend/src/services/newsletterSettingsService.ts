import api from "../utils/api";

export type DigestKind = "weekly" | "monthly";

export interface DigestSettings {
  kind: DigestKind;
  label: string;
  frequency: string;
  intro: string;
  topics: string[];
  includesArticles: boolean;
}

export interface DigestArticle {
  title: string;
  excerpt: string;
  url: string;
}

export interface DigestPreview {
  subject: string;
  label: string;
  frequency: string;
  intro: string;
  topics: string[];
  articles: DigestArticle[] | null;
}

export async function getDigestSettings(): Promise<DigestSettings[]> {
  const response = await api.get<{ digests: DigestSettings[] }>("/admin/newsletter/digests");
  return response.data.digests;
}

export async function saveDigestSettings(
  kind: DigestKind,
  payload: { intro: string; topics: string[] },
): Promise<DigestSettings> {
  const response = await api.put<{ digest: DigestSettings }>(`/admin/newsletter/digests/${kind}`, payload);
  return response.data.digest;
}

export async function getDigestPreview(kind: DigestKind): Promise<DigestPreview> {
  const response = await api.get<{ preview: DigestPreview }>(`/admin/newsletter/digests/${kind}/preview`);
  return response.data.preview;
}
