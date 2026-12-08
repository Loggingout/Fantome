import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";

const source = await readFile(new URL("../frontend/src/utils/socialEmbed.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const exported = {};
runInNewContext(compiled, { exports: exported, URL });
const { parseSocialEmbed, getSocialEmbed } = exported;

const samples = [
  ["X embed code", `<blockquote class="twitter-tweet"><p lang="en" dir="ltr">Hello</p>&mdash; Jack (@jack) <a href="https://twitter.com/jack/status/1234567890123456789?ref_src=twsrc%5Etfw">March 21, 2006</a></blockquote> <script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>`, "x", "https://platform.twitter.com/embed/Tweet.html?dnt=true&theme=dark&id=1234567890123456789"],
  ["X link", "https://x.com/jack/status/20", "x", "https://platform.twitter.com/embed/Tweet.html?dnt=true&theme=dark&id=20"],
  ["Instagram embed code", `<blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/p/CuABCdef12/?utm_source=ig_embed&amp;utm_campaign=loading" data-instgrm-version="14"><a href="https://www.instagram.com/p/CuABCdef12/?utm_source=ig_embed&amp;utm_campaign=loading">View post</a></blockquote><script async src="//www.instagram.com/embed.js"></script>`, "instagram", "https://www.instagram.com/p/CuABCdef12/embed/"],
  ["Instagram reel link", "https://www.instagram.com/reel/CxYz_123-AB/", "instagram", "https://www.instagram.com/reel/CxYz_123-AB/embed/"],
  ["TikTok embed code", `<blockquote class="tiktok-embed" cite="https://www.tiktok.com/@scout2015/video/6718335390845095173" data-video-id="6718335390845095173" style="max-width: 605px;"><section><a target="_blank" href="https://www.tiktok.com/@scout2015">@scout2015</a></section></blockquote> <script async src="https://www.tiktok.com/embed.js"></script>`, "tiktok", "https://www.tiktok.com/embed/v2/6718335390845095173"],
  ["Facebook iframe code", `<iframe src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fzuck%2Fposts%2F10102577175875681&show_text=true&width=500" width="500" height="600" style="border:none" scrolling="no" frameborder="0" allowfullscreen="true"></iframe>`, "facebook", null],
  ["Facebook link", "https://www.facebook.com/zuck/posts/10102577175875681", "facebook", null],
  ["YouTube iframe code", `<iframe width="560" height="315" src="https://www.youtube.com/embed/dQw4w9WgXcQ?si=abc" title="YouTube video player" frameborder="0" allowfullscreen></iframe>`, "youtube", null],
  ["YouTube short link", "https://youtu.be/dQw4w9WgXcQ?t=5", "youtube", "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"],
  ["YouTube watch link", "https://www.youtube.com/watch?v=dQw4w9WgXcQ", "youtube", "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"],
  ["Threads embed code", `<blockquote class="text-post-media" data-text-post-permalink="https://www.threads.net/@zuck/post/CuXyz123" data-text-post-version="0"></blockquote><script async src="https://www.threads.net/embed.js"></script>`, "threads", "https://www.threads.net/@zuck/post/CuXyz123/embed"],
  ["Bluesky embed code", `<blockquote class="bluesky-embed" data-bluesky-uri="at://did:plc:abc123xyz/app.bsky.feed.post/3kabcdef" data-bluesky-cid="bafy"><p>Hi</p><a href="https://bsky.app/profile/did:plc:abc123xyz/post/3kabcdef">link</a></blockquote><script async src="https://embed.bsky.app/static/embed.js" charset="utf-8"></script>`, "bluesky", "https://embed.bsky.app/embed/did:plc:abc123xyz/app.bsky.feed.post/3kabcdef"],
  ["LinkedIn iframe code", `<iframe src="https://www.linkedin.com/embed/feed/update/urn:li:share:7000000000000000000" height="600" width="504" frameborder="0" allowfullscreen="" title="Embedded post"></iframe>`, "linkedin", "https://www.linkedin.com/embed/feed/update/urn:li:share:7000000000000000000"],
];

for (const [name, input, provider, expectedSrc] of samples) {
  test(`parses ${name}`, () => {
    const embed = parseSocialEmbed(input);
    assert.ok(embed, `expected ${name} to be supported`);
    assert.equal(embed.provider, provider);
    assert.ok(embed.src.startsWith("https://"));
    if (expectedSrc) assert.equal(embed.src, expectedSrc);
  });
}

test("Facebook posts are wrapped in the post plugin with the encoded address", () => {
  const embed = parseSocialEmbed("https://www.facebook.com/zuck/posts/10102577175875681");
  const url = new URL(embed.src);
  assert.equal(url.pathname, "/plugins/post.php");
  assert.equal(url.searchParams.get("href"), "https://www.facebook.com/zuck/posts/10102577175875681");
});

test("YouTube embeds are sized by aspect ratio and allow fullscreen", () => {
  const embed = parseSocialEmbed("https://youtu.be/dQw4w9WgXcQ");
  assert.equal(embed.aspectRatio, "16 / 9");
  assert.equal(embed.allowFullscreen, true);
});

test("unsupported or unsafe input is rejected", () => {
  for (const input of [
    "",
    "   ",
    "<script>alert(1)</script>",
    "<script src=\"https://evil.example/x.js\"></script>",
    "<iframe src=\"https://evil.example/embed/dQw4w9WgXcQ\"></iframe>",
    "<iframe src=\"https://www.youtube.com.evil.example/embed/dQw4w9WgXcQ\"></iframe>",
    "javascript:alert(1)",
    "data:text/html,<script>alert(1)</script>",
    "https://evil.example/?u=https://www.youtube.com/embed/dQw4w9WgXcQ",
    "https://www.youtube.com@evil.example/embed/dQw4w9WgXcQ",
    "https://www.reddit.com/r/test/comments/abc123/title/",
    "not a link",
  ]) {
    assert.equal(parseSocialEmbed(input), null, `should reject: ${input}`);
  }
});

test("the Facebook plugin only accepts Facebook addresses", () => {
  assert.equal(
    getSocialEmbed("https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fevil.example%2Fx"),
    null,
  );
  assert.equal(getSocialEmbed("http://www.youtube.com/embed/dQw4w9WgXcQ"), null);
  assert.equal(getSocialEmbed("https://www.youtube.com:8443/embed/dQw4w9WgXcQ"), null);
});
