import { Node, mergeAttributes } from "@tiptap/react";

import { getSocialEmbed } from "../../../utils/socialEmbed";

/** Block node that stores only a validated embed address, never pasted markup. */
const SocialEmbed = Node.create({
  name: "socialEmbed",
  group: "block",
  atom: true,
  selectable: true,
  draggable: true,

  addAttributes() {
    return {
      src: { default: null, rendered: false },
    };
  },

  parseHTML() {
    return [
      {
        tag: "div[data-social-embed]",
        getAttrs: (element) => {
          const src = element.getAttribute("data-src");
          return src && getSocialEmbed(src) ? { src } : false;
        },
      },
    ];
  },

  renderHTML({ node, HTMLAttributes }) {
    const embed = getSocialEmbed(String(node.attrs.src ?? ""));
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-social-embed": embed?.provider ?? "",
        "data-src": embed?.src ?? "",
      }),
    ];
  },

  addNodeView() {
    return ({ node }) => {
      const embed = getSocialEmbed(String(node.attrs.src ?? ""));
      const dom = document.createElement("div");
      dom.setAttribute("data-social-embed", embed?.provider ?? "");
      dom.contentEditable = "false";
      dom.className =
        "my-6 flex items-center justify-between gap-3 rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-3 text-sm";

      const label = document.createElement("span");
      label.className = "min-w-0 text-neutral-200";
      label.textContent = embed ? `${embed.label} post embed` : "Unsupported embed";
      dom.append(label);

      const hint = document.createElement("span");
      hint.className = "shrink-0 text-xs text-neutral-500";
      hint.textContent = "Shown in Preview and on the article";
      dom.append(hint);

      return { dom };
    };
  },
});

export default SocialEmbed;
