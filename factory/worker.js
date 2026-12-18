// app.mateotirone.com: serves the build floor and proxies the agent status feed.
// The GitHub token never reaches the browser. Set it with:
//   npx wrangler secret put GITHUB_STATUS_TOKEN
// (fine-grained token, only repo mateotirone/sitefetch-crm, Issues: read-only)
const FEEDS = {
  '/api/status': { label: 'autopilot-status', schema: 'sitefetch.autopilot.status/v1' },
  '/api/builds': { label: 'builds-status', schema: 'sitefetch.builds.status/v1' },
};
const cache = {};

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
});

async function feed(env, path) {
  const { label, schema } = FEEDS[path];
  const c = cache[path] || (cache[path] = { etag: null, feed: null, at: 0 });
  if (c.feed && Date.now() - c.at < 20_000) return json(c.feed);
  if (!env.GITHUB_STATUS_TOKEN) return json({ error: 'feed not configured' }, 503);
  const headers = {
    accept: 'application/vnd.github+json',
    authorization: `Bearer ${env.GITHUB_STATUS_TOKEN}`,
    'user-agent': 'mateotirone-app',
    'x-github-api-version': '2022-11-28',
  };
  if (c.etag) headers['if-none-match'] = c.etag;
  const url = `https://api.github.com/repos/mateotirone/sitefetch-crm/issues?labels=${label}&state=open&per_page=1`;
  const res = await fetch(url, { headers });
  if (res.status === 304 && c.feed) { c.at = Date.now(); return json(c.feed); }
  if (!res.ok) return json({ error: 'feed unavailable' }, 502);
  const issues = await res.json();
  if (!issues.length) return json({ schema, builds: [], agents: [], events: [] });
  const match = String(issues[0]?.body || '').match(/```json\s*\n([\s\S]*?)\n```/);
  if (!match) return json({ error: 'no feed block' }, 502);
  let data;
  try { data = JSON.parse(match[1]); } catch { return json({ error: 'bad feed' }, 502); }
  if (data?.schema !== schema) return json({ error: 'unknown schema' }, 502);
  Object.assign(c, { etag: res.headers.get('etag'), feed: data, at: Date.now() });
  return json(data);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (FEEDS[url.pathname]) {
      if (request.method !== 'GET') return json({ error: 'method not allowed' }, 405);
      return feed(env, url.pathname);
    }
    return env.ASSETS.fetch(request);
  },
};
