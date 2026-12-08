import mongoose from "mongoose";
import { Blog } from "../models/Blog.js";
import { BlogRead } from "../models/BlogRead.js";
import { BlogReaction } from "../models/BlogReaction.js";
import { isProductionAnalyticsSource } from "../utils/analyticsSource.js";
import { buildDayparts, lastUtcDays } from "../utils/timeOfDay.js";

export async function recordBlogRead(req, res) {
  if (req.user?.role === "admin" || !isProductionAnalyticsSource(req)) return res.status(204).end();

  const { viewId, durationMs = 0 } = req.body ?? {};
  if (!mongoose.isValidObjectId(req.params.id) ||
      typeof viewId !== "string" || !/^[a-f\d]{32}$/i.test(viewId) ||
      !Number.isInteger(durationMs) || durationMs < 0 || durationMs > 8 * 60 * 60 * 1000) {
    return res.status(400).json({ message: "Invalid article read event." });
  }

  try {
    const post = await Blog.exists({
      _id: req.params.id,
      published: true,
      $or: [{ scheduledAt: null }, { scheduledAt: { $lte: new Date() } }],
    });
    if (!post) return res.status(404).json({ message: "Article not found." });

    await BlogRead.updateOne(
      { post: post._id, viewId },
      { $inc: { durationMs } },
      { upsert: true, setDefaultsOnInsert: true },
    );
    return res.status(204).end();
  } catch (error) {
    console.error("recordBlogRead error:", error);
    return res.status(500).json({ message: "Unable to record article read." });
  }
}

export async function getBlogAnalytics(_req, res) {
  try {
    const [posts, reads, reactions] = await Promise.all([
      Blog.find({ published: true }).select("title slug inflatedLikes inflatedDislikes").sort({ title: 1 }).lean(),
      BlogRead.aggregate([
        { $group: { _id: "$post", opens: { $sum: 1 }, readTimeMs: { $sum: "$durationMs" } } },
      ]),
      BlogReaction.aggregate([
        { $group: { _id: { post: "$post", reaction: "$reaction" }, count: { $sum: 1 } } },
      ]),
    ]);
    const readByPost = new Map(reads.map((row) => [String(row._id), row]));
    const reactionByPost = new Map();
    for (const row of reactions) {
      const id = String(row._id.post);
      const counts = reactionByPost.get(id) || { likes: 0, dislikes: 0 };
      counts[row._id.reaction === "like" ? "likes" : "dislikes"] = row.count;
      reactionByPost.set(id, counts);
    }

    return res.status(200).json(posts.map((post) => {
      const id = String(post._id);
      const read = readByPost.get(id);
      const counts = reactionByPost.get(id) || { likes: 0, dislikes: 0 };
      return {
        id,
        slug: post.slug || id,
        title: post.title,
        opens: read?.opens || 0,
        readTimeMs: read?.readTimeMs || 0,
        realLikes: counts.likes,
        realDislikes: counts.dislikes,
        inflatedLikes: post.inflatedLikes || 0,
        inflatedDislikes: post.inflatedDislikes || 0,
      };
    }));
  } catch (error) {
    console.error("getBlogAnalytics error:", error);
    return res.status(500).json({ message: "Unable to retrieve article analytics." });
  }
}

const TIMING_RANGE_DAYS = 30;

export async function getBlogTiming(_req, res) {
  try {
    const days = lastUtcDays(TIMING_RANGE_DAYS);
    const start = new Date(`${days[0]}T00:00:00.000Z`);
    const [result] = await BlogRead.aggregate([
      { $match: { createdAt: { $gte: start } } },
      {
        $facet: {
          totals: [{ $group: { _id: null, opens: { $sum: 1 }, readTimeMs: { $sum: "$durationMs" } } }],
          hourly: [{ $group: { _id: { $hour: "$createdAt" }, opens: { $sum: 1 }, readTimeMs: { $sum: "$durationMs" } } }],
          daily: [{ $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }, opens: { $sum: 1 }, readTimeMs: { $sum: "$durationMs" } } }],
          byArticle: [{ $group: { _id: { post: "$post", day: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } } }, opens: { $sum: 1 } } }],
        },
      },
    ]);

    const totals = result.totals[0] ?? { opens: 0, readTimeMs: 0 };
    const hourlyByHour = new Map(result.hourly.map((row) => [row._id, row]));
    const hourly = Array.from({ length: 24 }, (_, hour) => {
      const row = hourlyByHour.get(hour);
      return { hour, opens: row?.opens ?? 0, readTimeMs: row?.readTimeMs ?? 0 };
    });
    const likeRows = await BlogReaction.aggregate([
      { $match: { reaction: "like", createdAt: { $gte: start } } },
      { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }, likes: { $sum: 1 } } },
    ]);
    const likesByDate = new Map(likeRows.map((row) => [row._id, row.likes]));
    const dailyByDate = new Map(result.daily.map((row) => [row._id, row]));
    const daily = days.map((date) => {
      const row = dailyByDate.get(date);
      return { date, opens: row?.opens ?? 0, readTimeMs: row?.readTimeMs ?? 0, likes: likesByDate.get(date) ?? 0 };
    });

    const articleTotals = new Map();
    const articleDaily = new Map();
    for (const row of result.byArticle) {
      const id = String(row._id.post);
      articleTotals.set(id, (articleTotals.get(id) ?? 0) + row.opens);
      const byDay = articleDaily.get(id) ?? new Map();
      byDay.set(row._id.day, row.opens);
      articleDaily.set(id, byDay);
    }
    const topIds = [...articleTotals.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10).map(([id]) => id);
    const titles = new Map((await Blog.find({ _id: { $in: topIds } }).select("title").lean()).map((post) => [String(post._id), post.title]));
    const articleTrends = topIds.map((id) => ({
      id,
      title: titles.get(id) ?? "Untitled",
      opens: articleTotals.get(id),
      daily: days.map((date) => ({ date, opens: articleDaily.get(id)?.get(date) ?? 0 })),
    }));

    return res.status(200).json({
      rangeDays: TIMING_RANGE_DAYS,
      totals: {
        opens: totals.opens,
        readTimeMs: totals.readTimeMs,
        averageReadMs: totals.opens ? Math.round(totals.readTimeMs / totals.opens) : 0,
      },
      daily,
      hourly,
      dayparts: buildDayparts(hourly, "opens"),
      articleTrends,
    });
  } catch (error) {
    console.error("getBlogTiming error:", error);
    return res.status(500).json({ message: "Unable to retrieve article timing analytics." });
  }
}

export async function updateBlogInflation(req, res) {
  const { inflatedLikes, inflatedDislikes } = req.body ?? {};
  if (!mongoose.isValidObjectId(req.params.id) ||
      ![inflatedLikes, inflatedDislikes].every((value) => Number.isSafeInteger(value) && value >= 0 && value <= 1000000)) {
    return res.status(400).json({ message: "Adjustments must be whole numbers between 0 and 1,000,000." });
  }

  try {
    const post = await Blog.findOneAndUpdate(
      { _id: req.params.id, published: true },
      { $set: { inflatedLikes, inflatedDislikes } },
      { new: true, runValidators: true, timestamps: false },
    );
    if (!post) return res.status(404).json({ message: "Article not found." });
    return res.status(200).json({ inflatedLikes: post.inflatedLikes, inflatedDislikes: post.inflatedDislikes });
  } catch (error) {
    console.error("updateBlogInflation error:", error);
    return res.status(500).json({ message: "Unable to update article adjustments." });
  }
}