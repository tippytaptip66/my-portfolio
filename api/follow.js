const crypto = require("crypto");

const INITIAL_FOLLOWERS = 36;
const COUNT_KEY = "followers:count";
const IPS_KEY = "followers:ips";

function getRedisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/$/, ""), token };
}

async function redisCommand(cfg, command) {
  const res = await fetch(cfg.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(command)
  });
  if (!res.ok) {
    throw new Error(`Redis HTTP ${res.status}`);
  }
  const data = await res.json();
  if (data.error) {
    throw new Error(data.error);
  }
  return data.result;
}

function getClientIpHash(req) {
  const forwarded = req.headers["x-forwarded-for"];
  const rawIp = Array.isArray(forwarded)
    ? forwarded[0]
    : typeof forwarded === "string"
      ? forwarded.split(",")[0].trim()
      : req.socket?.remoteAddress || "unknown";

  return crypto.createHash("sha256").update(rawIp).digest("hex");
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  const cfg = getRedisConfig();
  if (!cfg) {
    return res.status(503).json({ error: "Follower database not configured yet." });
  }

  const ipHash = getClientIpHash(req);

  try {
    if (req.method === "GET") {
      await redisCommand(cfg, ["SET", COUNT_KEY, String(INITIAL_FOLLOWERS), "NX"]);
      const [rawCount, isMember] = await Promise.all([
        redisCommand(cfg, ["GET", COUNT_KEY]),
        redisCommand(cfg, ["SISMEMBER", IPS_KEY, ipHash])
      ]);
      const count = Number(rawCount) || INITIAL_FOLLOWERS;
      return res.status(200).json({ count, followed: Boolean(isMember) });
    }

    if (req.method === "POST") {
      const added = await redisCommand(cfg, ["SADD", IPS_KEY, ipHash]);
      if (added === 0) {
        return res.status(400).json({ error: "This IP has already followed." });
      }
      await redisCommand(cfg, ["SET", COUNT_KEY, String(INITIAL_FOLLOWERS), "NX"]);
      const newCount = await redisCommand(cfg, ["INCR", COUNT_KEY]);
      return res.status(200).json({ count: Number(newCount) });
    }

    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    return res.status(500).json({ error: "Failed to update follower count." });
  }
};
