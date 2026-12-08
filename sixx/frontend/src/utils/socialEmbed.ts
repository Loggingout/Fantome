export type SocialProvider =
  | "x"
  | "instagram"
  | "tiktok"
  | "facebook"
  | "youtube"
  | "threads"
  | "bluesky"
  | "linkedin";

export interface SocialEmbed {
  provider: SocialProvider;
  label: string;
  src: string;
  maxWidth: number;
  height?: number;
  aspectRatio?: string;
  allowFullscreen: boolean;
}

interface ProviderRule {
  label: string;
  hosts: string[];
  path: RegExp;
  maxWidth: number;
  height?: number;
  aspectRatio?: string;
  allowFullscreen?: boolean;
  accepts?: (url: URL) => boolean;
  layout?: (url: URL) => Pick<SocialEmbed, "height" | "aspectRatio" | "maxWidth">;
}

const isFacebookHref = (value: string | null) => {
  try {
    const url = new URL(value ?? "");
    return url.protocol === "https:" && /(^|\.)facebook\.com$/.test(url.hostname);
  } catch {
    return false;
  }
};

const PROVIDERS: Record<SocialProvider, ProviderRule> = {
  x: {
    label: "X",
    hosts: ["platform.twitter.com"],
    path: /^\/embed\/Tweet\.html$/,
    accepts: (url) => /^\d{1,25}$/.test(url.searchParams.get("id") ?? ""),
    maxWidth: 550,
    height: 600,
  },
  instagram: {
    label: "Instagram",
    hosts: ["www.instagram.com"],
    path: /^\/(?:p|reel|tv)\/[\w-]+\/embed(?:\/captioned)?\/?$/,
    maxWidth: 540,
    height: 720,
  },
  tiktok: {
    label: "TikTok",
    hosts: ["www.tiktok.com"],
    path: /^\/embed(?:\/v2)?\/\d+$/,
    maxWidth: 605,
    height: 740,
  },
  facebook: {
    label: "Facebook",
    hosts: ["www.facebook.com"],
    path: /^\/plugins\/(?:post|video)\.php$/,
    accepts: (url) => isFacebookHref(url.searchParams.get("href")),
    maxWidth: 500,
    height: 600,
    layout: (url) =>
      url.pathname.endsWith("video.php")
        ? { aspectRatio: "16 / 9", maxWidth: 560 }
        : { height: 600, maxWidth: 500 },
  },
  youtube: {
    label: "YouTube",
    hosts: ["www.youtube-nocookie.com", "www.youtube.com"],
    path: /^\/embed\/[\w-]{11}$/,
    maxWidth: 720,
    aspectRatio: "16 / 9",
    allowFullscreen: true,
  },
  threads: {
    label: "Threads",
    hosts: ["www.threads.net", "www.threads.com"],
    path: /^\/@[\w.]+\/post\/[\w-]+\/embed\/?$/,
    maxWidth: 550,
    height: 600,
  },
  bluesky: {
    label: "Bluesky",
    hosts: ["embed.bsky.app"],
    path: /^\/embed\/did:[a-z0-9]+:[\w.%:-]+\/app\.bsky\.feed\.post\/[A-Za-z0-9]+$/,
    maxWidth: 600,
    height: 520,
  },
  linkedin: {
    label: "LinkedIn",
    hosts: ["www.linkedin.com"],
    path: /^\/embed\/feed\/update\/urn:li:(?:share|ugcPost|activity):\d+$/,
    maxWidth: 504,
    height: 600,
  },
};

export const SUPPORTED_EMBED_PLATFORMS =
  "X, Instagram, TikTok, Facebook, YouTube, Threads, Bluesky and LinkedIn";

/** Returns embed details only for https URLs that exactly match an allowlisted provider embed endpoint. */
export function getSocialEmbed(src: string): SocialEmbed | null {
  let url: URL;
  try {
    url = new URL(src);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || url.username || url.password || url.port) return null;

  for (const [provider, rule] of Object.entries(PROVIDERS) as [SocialProvider, ProviderRule][]) {
    if (!rule.hosts.includes(url.hostname) || !rule.path.test(url.pathname)) continue;
    if (rule.accepts && !rule.accepts(url)) continue;

    const layout = rule.layout?.(url);
    return {
      provider,
      label: rule.label,
      src: url.toString(),
      maxWidth: layout?.maxWidth ?? rule.maxWidth,
      height: layout ? layout.height : rule.height,
      aspectRatio: layout ? layout.aspectRatio : rule.aspectRatio,
      allowFullscreen: Boolean(rule.allowFullscreen),
    };
  }
  return null;
}

function toEmbedSrc(raw: string): string | null {
  const value = raw.trim();
  if (!value) return null;

  const atUri = value.match(
    /^at:\/\/(did:[a-z0-9]+:[\w.%:-]+)\/app\.bsky\.feed\.post\/([A-Za-z0-9]+)$/,
  );
  if (atUri) return `https://embed.bsky.app/embed/${atUri[1]}/app.bsky.feed.post/${atUri[2]}`;

  let url: URL;
  try {
    url = new URL(value.startsWith("//") ? `https:${value}` : value);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  if (getSocialEmbed(url.toString())) return url.toString();

  const host = url.hostname.toLowerCase().replace(/^(?:www|m|mobile)\./, "");
  const path = url.pathname;

  switch (host) {
    case "twitter.com":
    case "x.com": {
      const match = path.match(/^\/(?:\w+|i\/web)\/status(?:es)?\/(\d+)/);
      return match
        ? `https://platform.twitter.com/embed/Tweet.html?dnt=true&theme=dark&id=${match[1]}`
        : null;
    }
    case "instagram.com": {
      const match = path.match(/^\/(?:[\w.]+\/)?(p|reels?|tv)\/([\w-]+)/);
      if (!match) return null;
      const type = match[1].startsWith("reel") ? "reel" : match[1];
      return `https://www.instagram.com/${type}/${match[2]}/embed/`;
    }
    case "tiktok.com": {
      const match = path.match(/\/video\/(\d+)/);
      return match ? `https://www.tiktok.com/embed/v2/${match[1]}` : null;
    }
    case "facebook.com": {
      if (!/\/(?:posts|permalink\.php|story\.php|videos|watch|reel|photos?|share)\b/.test(path)) {
        return null;
      }
      const isVideo = /\/(?:videos|watch|reel)\b/.test(path);
      const href = `https://www.facebook.com${path}${url.search}`;
      return `https://www.facebook.com/plugins/${isVideo ? "video" : "post"}.php?href=${encodeURIComponent(href)}&show_text=${isVideo ? "false" : "true"}&width=500`;
    }
    case "youtube.com":
    case "youtube-nocookie.com":
    case "youtu.be": {
      const id =
        host === "youtu.be"
          ? path.split("/")[1]
          : (path.match(/^\/(?:shorts|embed|live)\/([\w-]{11})/)?.[1] ?? url.searchParams.get("v"));
      return id && /^[\w-]{11}$/.test(id)
        ? `https://www.youtube-nocookie.com/embed/${id}`
        : null;
    }
    case "threads.net":
    case "threads.com": {
      const match = path.match(/^\/(@[\w.]+)\/post\/([\w-]+)/);
      return match ? `https://www.${host}/${match[1]}/post/${match[2]}/embed` : null;
    }
    case "bsky.app": {
      const match = path.match(/^\/profile\/(did:[a-z0-9]+:[\w.%:-]+)\/post\/([A-Za-z0-9]+)/);
      return match
        ? `https://embed.bsky.app/embed/${match[1]}/app.bsky.feed.post/${match[2]}`
        : null;
    }
    default:
      return null;
  }
}

const decodeEntities = (value: string) =>
  value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0*39;|&apos;/g, "'")
    .replace(/&#x2F;/gi, "/")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

// Attributes that carry a post address in each platform's copied embed code, in priority order.
const CANDIDATE_ATTRIBUTES = [
  "src",
  "data-bluesky-uri",
  "data-instgrm-permalink",
  "data-text-post-permalink",
  "data-href",
  "cite",
  "href",
];

function collectCandidates(input: string): string[] {
  const text = input.trim();
  if (!text) return [];
  if (!/[<>]/.test(text)) return [text];

  const found = new Map<string, string[]>();
  const attributePattern = /([a-z][\w:-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
  for (const match of text.matchAll(attributePattern)) {
    const name = match[1].toLowerCase();
    const value = decodeEntities(match[2] ?? match[3] ?? "");
    if (name === "data-video-id" && /^\d+$/.test(value)) {
      found.set("src", [...(found.get("src") ?? []), `https://www.tiktok.com/embed/v2/${value}`]);
    } else if (CANDIDATE_ATTRIBUTES.includes(name)) {
      found.set(name, [...(found.get(name) ?? []), value]);
    }
  }

  return CANDIDATE_ATTRIBUTES.flatMap((name) => found.get(name) ?? []);
}

/** Accepts pasted embed code or a post link and returns a validated embed, or null if unsupported. */
export function parseSocialEmbed(input: string): SocialEmbed | null {
  for (const candidate of collectCandidates(input)) {
    const src = toEmbedSrc(candidate);
    const embed = src ? getSocialEmbed(src) : null;
    if (embed) return embed;
  }
  return null;
}
