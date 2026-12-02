// Every fact on the site comes from Mateo's brand positioning doc (2026-11-30).
// Don't add numbers or claims here without a source.
export const SITE = {
  name: 'Mateo Tirone',
  url: 'https://mateotirone.com',
  promise: "I don't write code. I direct AI to ship real products, and I give away the Claude skills that do it.",
  description:
    'Mateo Tirone is a former CTO who runs a team of AI agents as their PM, QA and ops. He gives away the Claude skills behind his real builds, free.',
  // Fill in when the handles are claimed (positioning plan task 2).
  socials: [] as { label: string; href: string }[],
};

export type Skill = {
  code: string;
  slug: string;
  name: string;
  does: string;
  from: string;
  for: string;
  status: 'packaging' | 'soon';
};

// Source: "Quick skills to make and market" in the positioning doc.
export const SKILLS: Skill[] = [
  { code: 'SK-01', slug: 'mac-storage-cleanup', name: 'Mac storage cleanup', does: 'Finds what is eating your disk and checks each file has a cloud copy before anything is removed.', from: 'Freeing up my own MacBook storage', for: 'Anyone with a full laptop', status: 'packaging' },
  { code: 'SK-02', slug: 'morning-brief', name: 'Morning brief', does: 'One page each morning: what is due, what moved overnight, what needs you.', from: 'My morning skill and dashboard brief', for: 'Founders and operators', status: 'soon' },
  { code: 'SK-03', slug: 'thread-status', name: 'Status of every thread', does: 'A one-message rundown of every open Claude Code thread and pull request, grouped by what needs you.', from: 'My status skills', for: 'People running many Claude Code threads', status: 'soon' },
  { code: 'SK-04', slug: 'page-layout-plan', name: 'Page layout plan', does: 'Writes a section-by-section plan for a web page before anything gets built.', from: 'My website page layout skill', for: 'Anyone building a site with AI', status: 'soon' },
  { code: 'SK-05', slug: 'predecessor-planner', name: 'Predecessor planner', does: 'Orders any to-do list so each task builds on the one before it.', from: 'The core rule of my dashboard', for: 'Operators and PMs', status: 'soon' },
  { code: 'SK-06', slug: 'squarespace-to-cloudflare', name: 'Squarespace to Cloudflare', does: 'Moves a domain off Squarespace and onto Cloudflare, step by step.', from: 'Moving mateotirone.com', for: 'Small business owners and solo founders', status: 'soon' },
  { code: 'SK-07', slug: 'error-triage', name: 'Prod error triage', does: 'Turns Sentry and PostHog noise into a short, ranked fix list.', from: "Builder's Edge error sync", for: 'Small SaaS teams', status: 'soon' },
  { code: 'SK-08', slug: 'reel-planner', name: 'Reel planner', does: 'Plans and scripts a short video around a tested three-second hook.', from: 'My virality skill', for: 'Creators', status: 'soon' },
];

// Source: "Operator's playbook" pillar and project rules.
export const RULES = [
  { n: '01', title: 'Every task needs a predecessor.', body: 'Nothing starts until the task it builds on is done. A to-do list becomes a sequence, and AI stops redoing work.' },
  { n: '02', title: 'Document the work. Don’t invent content.', body: 'Every post starts as something that actually shipped. The receipts are already on screen.' },
  { n: '03', title: 'I’m the operator, not the coder.', body: 'I write the brief, check the result and decide what ships. The agents write the code.' },
];
