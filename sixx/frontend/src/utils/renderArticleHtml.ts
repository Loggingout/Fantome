import DOMPurify from "dompurify";

import { getSocialEmbed } from "./socialEmbed";

const SANDBOX = "allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox";

/** Sanitizes article HTML, then turns validated embed placeholders into sandboxed iframes. */
export function renderArticleHtml(content: string): string {
  const clean = DOMPurify.sanitize(content);
  if (!clean.includes("data-social-embed")) return clean;

  const template = document.createElement("template");
  template.innerHTML = clean;

  template.content.querySelectorAll("div[data-social-embed]").forEach((placeholder) => {
    const embed = getSocialEmbed(placeholder.getAttribute("data-src") ?? "");
    if (!embed) {
      placeholder.remove();
      return;
    }

    const frame = document.createElement("div");
    frame.className = "my-8 mx-auto w-full overflow-hidden rounded-lg bg-white/5";
    frame.style.maxWidth = `${embed.maxWidth}px`;
    if (embed.aspectRatio) frame.style.aspectRatio = embed.aspectRatio;
    else if (embed.height) frame.style.height = `${embed.height}px`;

    const iframe = document.createElement("iframe");
    iframe.setAttribute("src", embed.src);
    iframe.setAttribute("title", `${embed.label} post`);
    iframe.setAttribute("loading", "lazy");
    iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    iframe.setAttribute("sandbox", SANDBOX);
    if (embed.allowFullscreen) iframe.setAttribute("allowfullscreen", "");
    iframe.setAttribute("class", "h-full w-full border-0");

    frame.append(iframe);
    placeholder.replaceWith(frame);
  });

  return template.innerHTML;
}
