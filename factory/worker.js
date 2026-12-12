// app.mateotirone.com: serves the build floor and proxies the agent status feed.
// The GitHub token never reaches the browser. Set it with:
//   npx wrangler secret put GITHUB_STATUS_TOKEN
// (fine-grained token, only repo mateotirone/sitefetch-crm, Issues: read-only)
const FEED_URL = 'https://api.github.com/repos/mateotirone/sitefetch-crm/issues?labels=autopilot-status&state=open&per_page=1';
const SCHEMA = 'sitefetch.autopilot.status/v1';
let cache = { etag: null, feed: null, at: 0 };

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
});

async function status(env) {
  if (cache.feed && Date.now() - cache.at < 20_000) return json(cache.feed);
  if (!env.GITHUB_STATUS_TOKEN) return json({ error: 'feed not configured' }, 503);
  const headers = {
    accept: 'application/vnd.github+json',
    authorization: `Bearer ${env.GITHUB_STATUS_TOKEN}`,
    'user-agent': 'mateotirone-app',
    'x-github-api-version': '2022-11-28',
  };
  if (cache.etag) headers['if-none-match'] = cache.etag;
  const res = await fetch(FEED_URL, { headers });
  if (res.status === 304 && cache.feed) { cache.at = Date.now(); return json(cache.feed); }
  if (!res.ok) return json({ error: 'feed unavailable' }, 502);
  const issues = await res.json();
  const match = String(issues[0]?.body || '').match(/```json\s*\n([\s\S]*?)\n```/);
  if (!match) return json({ error: 'no feed block' }, 502);
  let feed;
  try { feed = JSON.parse(match[1]); } catch { return json({ error: 'bad feed' }, 502); }
  if (feed?.schema !== SCHEMA) return json({ error: 'unknown schema' }, 502);
  cache = { etag: res.headers.get('etag'), feed, at: Date.now() };
  return json(feed);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/status') {
      if (request.method !== 'GET') return json({ error: 'method not allowed' }, 405);
      return status(env);
    }
    return env.ASSETS.fetch(request);
  },
};
