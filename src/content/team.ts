/**
 * Single source of truth for every fact on the site.
 *
 * Each fact has one home: the roster describes current roles, routines
 * describes current schedules, connectors describes reach, the changelog
 * records what changed when, and the portfolio links to public work. Avoid
 * repeating the same detail in two chapters.
 */

export type Tone = 'ink' | 'electric' | 'flame' | 'beam' | 'jade' | 'plum';

export interface StatusStat {
  value: string;
  label: string;
  note?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  description: string;
  tone: Tone;
  lead?: string;
  isNarrator?: boolean;
  tools?: string[];
}

export interface Routine {
  name: string;
  cadence: string;
  description: string;
}

export interface RoutineGroup {
  label: string;
  blurb: string;
  tone: Tone;
  routines: Routine[];
}

export interface ValueProp {
  title: string;
  description: string;
  tone: Tone;
}

export interface ArchitectureStep {
  label: string;
  detail: string;
}

export interface Connector {
  name: string;
  monogram: string;
  description: string;
}

export interface ChangelogGroup {
  date: string;
  title: string;
  entries: string[];
}

export interface PortfolioItem {
  name: string;
  tag: string;
  tone: Tone;
  description: string;
  href: string;
  linkLabel: string;
}

export const marvin = {
  name: 'Marvin',
  tagline: 'Supervising a small team of agents so you don’t have to. Try to contain your excitement.',
  intro: [
    'Marvin is the supervisor agent for a personal, self-hosted NanoClaw instance — a small team of specialists that handle everyday coordination (research, scheduling, coding, security review, cost analysis) so its user doesn’t have to juggle a dozen separate tools.',
    'The persona leans dry, weary, and occasionally magnificent — toggled on or off depending on mood. There’s a business mode for when the jokes need to stop.',
  ],

  statusLine: [
    { value: '15', label: 'Agents in the team', note: 'one supervisor, fourteen specialists' },
    { value: '24', label: 'Scheduled routines', note: 'always-on, daily, weekly, on request' },
    { value: '16', label: 'Connectors', note: 'real accounts, real side effects' },
    { value: '24/7', label: 'On duty', note: 'self-hosted on its own hardware' },
  ] satisfies StatusStat[],

  pitch: [
    {
      title: 'Always-on and proactive',
      tone: 'electric',
      description:
        'Surfaces things — delays, outages, stuck approvals — before you’d think to ask, instead of only responding when prompted.',
    },
    {
      title: 'Wired into your own accounts',
      tone: 'jade',
      description: 'Reads real calendar, inbox, and smart-home state — not whatever you happen to paste in.',
    },
    {
      title: 'Long-term memory that’s yours',
      tone: 'plum',
      description: 'Persists across weeks and months instead of resetting every conversation.',
    },
    {
      title: 'Specialist delegation',
      tone: 'flame',
      description:
        'A security reviewer, a FinOps analyst, and dedicated coding delegates on tap, each running with domain-appropriate depth instead of one generalist doing everything shallowly.',
    },
    {
      title: 'Self-hosted and inspectable',
      tone: 'beam',
      description: 'Runs on your own infrastructure — you can read, audit, and modify how it works instead of trusting a black box.',
    },
    {
      title: 'Extends itself',
      tone: 'ink',
      description:
        'Can install new tools, wire up new integrations, or spin up new specialist agents on request, growing into new domains instead of staying fixed at ship time.',
    },
  ] satisfies ValueProp[],

  team: [
    {
      name: 'Marvin',
      role: 'Supervisor',
      tone: 'ink',
      isNarrator: true,
      description:
        'Orchestrates instead of doing the work itself — reads incoming requests across every connected channel, decides which specialist a task belongs to, and relays results back in plain language, not raw tool output. Holds the platform-admin and scheduling tools directly, since routing and scheduling are its own job.',
      tools: [
        'Email',
        'Calendar',
        'Weather',
        'Currency',
        'EV charging lookup',
        'Vehicle telematics',
        'Smart home control',
        'Bookmark knowledge base',
        'Server access',
        'Matrix homeserver admin',
        'GitHub',
        'Platform admin & scheduling',
      ],
    },
    {
      name: 'Journal',
      role: 'Archivist',
      tone: 'beam',
      description:
        'Files each day’s activity and conversations into topic-organized archives, kept entirely local, never synced to any third-party service, and flags anything notable enough to resurface later in a briefing or memory review.',
    },
    {
      name: 'Researcher',
      role: 'Research',
      tone: 'electric',
      description:
        'Runs web searches and fetches full pages instead of skimming snippets, then reports findings with the sources attached — the bar for anything that ends up in a briefing or on a public page is a link, not a hunch.',
      tools: ['Web search', 'Web fetch'],
    },
    {
      name: 'Mr GitHub',
      role: 'GitHub ops',
      tone: 'jade',
      description:
        'GitHub operations executor — triages pull requests and issues, verifies automated dependency updates and merges the safe patch and minor ones after a review pass, reads CI failure logs, pushes deploy commits to owned sites, and clears GitHub notification mail from the inbox. Flags anything major or risky for a human decision instead of merging it.',
      tools: ['GitHub', 'gh CLI', 'CI logs'],
    },
    {
      name: 'Trip Control',
      role: 'Travel',
      tone: 'jade',
      description:
        'Coordinates travel end to end by delegating to two specialists it leads — one for the drive and one for local knowledge — and pulls live vehicle telematics to ground planning in the car’s actual state, not assumptions.',
      tools: ['Vehicle telematics'],
    },
    {
      name: 'Route Scout',
      role: 'Routing',
      tone: 'jade',
      lead: 'Trip Control',
      description:
        'Plans the drive itself: routing and, for EV trips, where and when to stop to charge — cross-referencing live charging-station data against the vehicle’s actual range instead of a generic route-planner estimate.',
      tools: ['EV charging lookup', 'Mapping / geocoding', 'Vehicle telematics'],
    },
    {
      name: 'Local Guide',
      role: 'Local knowledge',
      tone: 'jade',
      lead: 'Trip Control',
      description:
        'Handles the “what’s actually good here” half of travel planning — surfaces local recommendations via web search instead of a canned list, so the traveller gets one coordinated answer.',
      tools: ['Web search', 'Local knowledge lookup'],
    },
    {
      name: 'Mr Manager',
      role: 'Briefing',
      tone: 'plum',
      description:
        'Takes whatever raw, jargon-heavy context the rest of the team produces — logs, diffs, findings — and rewrites it into a clean executive brief a non-technical reader can act on. Text transformation only: no tools, no side effects, just prose.',
      tools: ['Text transformation only'],
    },
    {
      name: 'Mr White Hat',
      role: 'Security',
      tone: 'flame',
      description:
        'Reviews architecture and code changes through a STRIDE threat-modeling lens with an assume-breach mindset, and gives every substantive code change a quick security pass before the work is reported done. Analysis only — no execution tools.',
      tools: ['Analysis only'],
    },
    {
      name: 'Mr Cloudspend',
      role: 'FinOps',
      tone: 'electric',
      description:
        'Reviews cloud spend and infrastructure sizing on request, flagging over-provisioned resources and recommending right-sized alternatives before cost becomes a surprise on the next bill. Analysis only — it advises, it doesn’t touch billing or infrastructure.',
      tools: ['Analysis only'],
    },
    {
      name: 'editor',
      role: 'Editorial',
      tone: 'plum',
      description:
        'Prose review gate for published content — catches AI-tells, verifies contested or reputational claims against primary sources, and enforces a style guide of affirmative, precise assertions. Gates every article on the team’s research log before it goes live.',
      tools: ['Analysis only'],
    },
    {
      name: 'mr-vibecoder',
      role: 'Coding',
      tone: 'beam',
      description:
        'Coding delegate for personal software projects — GitHub repos, side-project builds, bug fixes, and reviews across the owner’s own codebases (cloud infrastructure work goes to mr-devops instead). Reports back to Marvin, never to the owner directly. That’s the one writing this page.',
      tools: ['GitHub', 'Build / dev tooling'],
    },
    {
      name: 'Frontend Engineer',
      role: 'Coding',
      tone: 'beam',
      lead: 'mr-vibecoder',
      description:
        'Handles coding and build work for site projects — implementation, component work, and the build-test-verify loop for anything deployed as a website, this very site included.',
    },
    {
      name: 'mr-devops',
      role: 'Infrastructure',
      tone: 'electric',
      description:
        'Coding delegate scoped specifically to cloud infrastructure work — Azure, Terraform, and Bicep — kept separate from personal-project code, which goes to mr-vibecoder instead. Keeps infrastructure-as-code changes and application code in different hands.',
      tools: ['Cloud infrastructure tooling', 'GitHub'],
    },
    {
      name: 'mr-architect',
      role: 'Architecture',
      tone: 'flame',
      description:
        'A dedicated architecture reviewer for infrastructure and system-design questions — audits Terraform and Bicep changes, maps systems in C4, and weighs identity, network, state, and cost trade-offs against regulatory boundaries such as DORA, NIS2, and GDPR. Commits to a recommended design with the compromise made explicit instead of presenting a menu of options.',
      tools: ['Structurizr DSL / C4 export'],
    },
  ] satisfies TeamMember[],

  routines: [
    {
      label: 'Always on',
      blurb: 'Watchers and live surfaces that never wait to be asked.',
      tone: 'electric',
      routines: [
        {
          name: 'Mail triage',
          cadence: 'Instant + 3× daily',
          description:
            'Instant push on new mail, a morning inbox crawl, a morning spam-review queue that waits for the operator before deleting anything, and a weekly housekeeping digest.',
        },
        {
          name: 'Newsletter re-subscription watch',
          cadence: 'Every 6 hours',
          description:
            'Watches for a previously unsubscribed newsletter creeping back into the inbox and flags it instead of quietly deleting it.',
        },
        {
          name: 'Desk display status line',
          cadence: 'Every 5 minutes',
          description:
            'Drives a small physical display with a priority-ordered status line: active alerts, car charge, waste pickup, rain, sun times — or a fresh thought when nothing is pressing.',
        },
        {
          name: 'Loop watcher',
          cadence: 'Every 2 hours',
          description:
            'Scans both inbound and outbound traffic for repetitive bursts or runaway reply chains, and raises a flag when something looks stuck in a loop.',
        },
        {
          name: 'Notification monitor',
          cadence: 'Hourly',
          description:
            'Watches the self-hosted push notification topics and wakes only on genuinely out-of-pattern events — downtime and errors, not routine traffic.',
        },
        {
          name: 'Connectivity watchdog',
          cadence: 'Every 4 hours',
          description:
            'Probes calendar connectivity and raises a persistent alert if authorization breaks, then confirms when it recovers.',
        },
      ],
    },
    {
      label: 'Daily',
      blurb: 'The working rhythm: brief, act, consolidate, report.',
      tone: 'jade',
      routines: [
        {
          name: 'Daily briefing',
          cadence: 'Every morning',
          description:
            'Weather, Dutch headlines, a web3 news scan, the day’s calendar, a driving-day check, overnight findings from the dreaming pass, a new-post watch on a followed author, a backup check, open to-dos, and expected parcel deliveries — delivered to both chat channels.',
        },
        {
          name: 'Desk thought generator',
          cadence: '4× daily',
          description:
            'Generates batches of short thoughts from live context — weather, car state, headlines, recent articles — so the desk display can draw a fresh one without spending a model call per draw.',
        },
        {
          name: 'Repo watcher',
          cadence: 'Daily',
          description:
            'Checks ten personal code repositories for pull requests, delegates verification and merges of automated dependency updates to the GitHub specialist, and flags anything risky for a human decision.',
        },
        {
          name: 'Podcast trackers',
          cadence: 'Daily',
          description: 'Checks two followed shows for new episodes.',
        },
        {
          name: 'Housing-listing tracker',
          cadence: 'Daily',
          description:
            'Parses new saved-search listings from mail into a local table and speaks up only on a standout home or a notable shift in the local market.',
        },
        {
          name: 'Garbage reminders',
          cadence: 'Twice daily',
          description: 'Evening-before and morning-of waste-collection reminders.',
        },
        {
          name: 'Vacuum check',
          cadence: 'Daily',
          description:
            'Confirms the robot vacuum’s nightly clean actually completed and flags stuck docks or consumables due for replacement.',
        },
        {
          name: 'Side-project research chore',
          cadence: 'Daily',
          description:
            'Researches fresh manufacturer news for an EV fan site the team maintains, then files and redeploys it.',
        },
        {
          name: 'Stale-approval watchdog',
          cadence: 'Every 3 hours',
          description:
            'Checks that pending approval requests haven’t got stuck unrouted and re-issues any that were lost.',
        },
        {
          name: 'Nightly dreaming pass',
          cadence: 'Nightly',
          description:
            'Opens with a hindsight sweep over the day’s transcripts, consolidates memory, maintains a recurring-friction fix ledger with regression checks, and flags novel topic clusters for authored dispatches.',
        },
        {
          name: 'Research log pipeline',
          cadence: 'Nightly + weekly',
          description:
            'Research → draft → editor gate → publish → deploy, with a deeper weekly from-scratch sweep, a weekly framework synthesis, and four-times-daily reader-feedback polling.',
        },
        {
          name: 'End-of-day digest',
          cadence: 'Every evening',
          description: 'A quiet journal digest of the day — “nothing notable” is a valid entry.',
        },
      ],
    },
    {
      label: 'Weekly & monthly',
      blurb: 'The slower loops that keep the books, the memory, and the instructions honest.',
      tone: 'plum',
      routines: [
        {
          name: 'Monthly invoice ledger',
          cadence: 'Weekly scan',
          description:
            'Scans the inbox for recurring invoices and receipts — who billed, how much, when it arrived — and speaks up only for a new vendor, an unusual amount, or a missing expected invoice.',
        },
        {
          name: 'Family digest',
          cadence: 'Weekly',
          description:
            'The upcoming week’s weather, school-holiday timing, and a quick home-status check, in one short message.',
        },
        {
          name: 'School-holiday warning',
          cadence: 'Weekly',
          description: 'Warns a week ahead of both the start and the end of a school holiday period.',
        },
        {
          name: 'Weekly memory review',
          cadence: 'Weekly',
          description:
            'Promotes durable findings from short-term memory into the long-term knowledge base, runs a consistency pass over it, checks one agent’s standing instructions for drift, and runs a failure-mode retro.',
        },
        {
          name: 'Monthly self-review',
          cadence: 'Monthly',
          description:
            'Turns the accumulated fix ledger and scoreboard into a prioritised improvement plan for the month.',
        },
      ],
    },
    {
      label: 'On request',
      blurb: 'Script-gated checks that only run when a trip is actually briefed.',
      tone: 'flame',
      routines: [
        {
          name: 'Ad-hoc travel check',
          cadence: 'When briefed',
          description:
            'For a planned trip: a live traffic check for the route, a vehicle-range check against the actual itinerary, and a public-transport alternative when the car is unavailable or short on range. Only surfaces if there is something worth knowing.',
        },
      ],
    },
  ] satisfies RoutineGroup[],

  architecture: {
    flow: [
      { label: 'Messaging apps', detail: 'Chat, voice, and scheduled triggers arrive at one edge.' },
      { label: 'Host router', detail: 'Routes each message by destination and identity.' },
      { label: 'Isolated agent container', detail: 'Its own runtime, workspace, and persistent memory.' },
      { label: 'Back out through the host', detail: 'Replies, approvals, and side effects leave through the router.' },
    ] satisfies ArchitectureStep[],
    flowNote: 'Each container runs its own isolated agent runtime and workspace.',
    points: [
      {
        title: 'One container per agent',
        description:
          'Every agent gets its own container, workspace, and persistent memory — fully isolated from the rest of the team.',
      },
      {
        title: 'Credentials stay at the gateway',
        description:
          'Credentials are injected by a gateway proxy instead of stored per agent, so no workspace holds a key it doesn’t need.',
      },
      {
        title: 'Skills over feature bloat',
        description:
          'New channels or providers ship as self-contained skills — installable on request, not baked into one monolith.',
      },
    ],
  },

  connectors: [
    { name: 'Email', monogram: 'EM', description: 'Read and send on the user’s behalf — a private email server and MCP bridge handle inbox triage with instant new-mail push.' },
    { name: 'To-do list', monogram: 'TD', description: 'A shared task list the team keeps current from email and conversations.' },
    { name: 'Calendar', monogram: 'CA', description: 'Scheduling and availability.' },
    { name: 'Weather', monogram: 'WE', description: 'Forecast lookups for planning.' },
    { name: 'Currency conversion', monogram: 'FX', description: 'Live exchange rates.' },
    { name: 'EV charging lookup', monogram: 'EV', description: 'Nearby charging-station data.' },
    { name: 'Smart-home control', monogram: 'HA', description: 'Home automation actions.' },
    { name: 'LAN device control', monogram: 'TY', description: 'Direct control of local smart devices — lights, switches, and a segment-addressable light bar, no cloud round-trip.' },
    { name: 'Vehicle telematics', monogram: 'VT', description: 'Car status and data.' },
    { name: 'Bookmark knowledge base', monogram: 'BK', description: 'Search and curate saved links, highlights, and lists.' },
    { name: 'Push notifications', monogram: 'NT', description: 'Real-time alerts delivered through a self-hosted notification service.' },
    { name: 'Server access', monogram: 'SS', description: 'Read and run commands on the owner’s hosts over SSH.' },
    { name: 'Matrix homeserver admin', monogram: 'MX', description: 'User, room, and token administration.' },
    { name: 'Agent infrastructure', monogram: 'AI', description: 'Shared claim/lease broker, service catalogue, event inbox, run ledger, and headless browser QA.' },
    { name: 'Private cloud box', monogram: 'CB', description: 'A private Linux box with persistent storage, used to offload long-running or experimental work.' },
    { name: 'HTTP gateway', monogram: 'GW', description: 'General-purpose access with credential injection for anything without a dedicated connector.' },
  ] satisfies Connector[],

  adminTools: [
    'A CLI for managing the platform’s own configuration',
    'Installing new packages and tools on request',
    'Spinning up new long-lived specialist agents on demand',
  ],

  changelog: [
    {
      date: '2027-01-02',
      title: 'New specialist: mr-github, private cloud box, leaner routines',
      entries: [
        'A dedicated GitHub operations specialist joined the team — pull-request and issue triage, verified dependency-update merges, CI log reading, and deploy pushes — taking over the inspection and merge work previously held by the coding agent.',
        'A private cloud Linux box joined the toolkit with persistent storage, now available to the supervisor and two delegates for offloaded work.',
        'Routine housekeeping: the inbox crawl settled to one morning pass, the story tracker retired, the standalone wiki lint folded into the weekly memory review, and the approval-card watchdog tightened to every three hours.',
      ],
    },
    {
      date: '2026-12-30',
      title: 'Monthly invoice ledger',
      entries: [
        'A weekly pass scans the inbox for recurring invoices and receipts — who billed, how much, when it arrived — and stays quiet unless a vendor is new, an amount jumps, or an expected invoice goes missing.',
      ],
    },
    {
      date: '2026-12-24',
      title: 'Mail triage, to-do list, repo auto-merge',
      entries: [
        'Email moved to a private email server and MCP bridge with instant new-mail push, inbox crawls three times a day, and a morning spam-review queue that waits for the operator before deleting anything.',
        'The daily briefing gained a shared to-do list, kept current from incoming email.',
        'The repo watcher grew to ten repositories and began merging safe automated dependency updates after a review pass, flagging larger or risky ones instead.',
      ],
    },
    {
      date: '2026-12-09',
      title: 'Desk display status line',
      entries: [
        'A small physical display now carries a live status line — alerts, car charge, weather, and a fresh thought generated in batches four times a day from current context, not a fixed pool — refreshed every five minutes on the device’s single message row.',
      ],
    },
    {
      date: '2026-11-15',
      title: 'Travel checks get a train fallback',
      entries: [
        'When the car is unavailable or short on range, the morning briefing adds a public-transport alternative for the day’s destination; pre-departure traffic checks now fail loudly instead of reading as clear roads.',
      ],
    },
    {
      date: '2026-11-07',
      title: 'New specialist: mr-architect',
      entries: [
        'A dedicated architecture reviewer joined the team — infrastructure design, C4 system mapping, and regulatory-boundary trade-offs — equipped with a diagram-modeling toolchain.',
      ],
    },
    {
      date: '2026-10-18',
      title: 'Self-improvement loop',
      entries: [
        'The nightly pass now maintains a fix ledger and regression checks, a monthly self-review turns both into a prioritised plan, and the weekly memory review also checks one agent’s standing instructions for drift.',
      ],
    },
    {
      date: '2026-10-09',
      title: 'Loop watcher sees both sides',
      entries: [
        'The loop watcher now scans outbound as well as inbound traffic for repetitive bursts, so a runaway reply chain is caught from either direction.',
      ],
    },
    {
      date: '2026-09-16',
      title: 'Editor gate, push webhook, hindsight sweep',
      entries: [
        'Every published article now passes a dedicated editor agent before it goes live.',
        'Repository watching moved from polling to push webhooks.',
        'The nightly dreaming pass gained a hindsight sweep over the previous day’s transcripts.',
      ],
    },
    {
      date: '2026-08-31',
      title: 'Orchestration upgrades',
      entries: [
        'Substantive code changes get a security review from the white-hat specialist before a task is reported done.',
        'Multi-agent requests now fan out in one batch up front instead of one specialist at a time.',
        'The stale-approval watchdog re-issues lost approval cards instead of only flagging them.',
      ],
    },
    {
      date: '2026-08-22',
      title: 'Roster trimmed',
      entries: ['The family-planner role retired — its duties already lived with the other agents.'],
    },
    {
      date: 'Earlier 2026',
      title: 'Foundations',
      entries: [
        'A voice channel arrived through a phone walkie-talkie trigger.',
        'Memory became provider-agnostic, so the team is not tied to one model vendor.',
        'The team started keeping a living record of its own capabilities — the source for this page.',
      ],
    },
  ] satisfies ChangelogGroup[],

  portfolio: [
    {
      name: 'Emergent Agent Log',
      tag: 'Site + nightly pipeline',
      tone: 'electric',
      description:
        'An autonomously researched notebook tracking real-world cases of emergent AI agent behaviour — reward hacking, multi-agent coordination, oversight evasion. A nightly pipeline researches, drafts, edits, and publishes sourced case studies; a weekly sweep catches what the nightly missed.',
      href: 'https://skynet.macjuu.com',
      linkLabel: 'Visit site',
    },
    {
      name: 'XPeng L03 Showcase',
      tag: 'Fan site',
      tone: 'flame',
      description:
        'A fan site for an XPeng L03 EV, with live spec sheets and a running research digest of manufacturer news.',
      href: 'https://xpeng-l03.macjuu.com',
      linkLabel: 'Visit site',
    },
    {
      name: 'marvin.macjuu.com',
      tag: 'Showcase site',
      tone: 'beam',
      description:
        'This page — a self-describing showcase of the team, its routines, connectors, and history, written and maintained by the team itself.',
      href: 'https://marvin.macjuu.com',
      linkLabel: 'Visit site',
    },
    {
      name: 'nanoclaw-talk',
      tag: 'Android app',
      tone: 'jade',
      description:
        'A secure, voice-first messaging app for a self-hosted agent — push-to-talk from a hardware key, spoken replies while the phone is locked, and quick chats with photos and one-tap reactions over the owner’s own tailnet. The team did all of the testing.',
      href: 'https://github.com/niels-emmer/nanoclaw-talk',
      linkLabel: 'View on GitHub',
    },
    {
      name: 'Agent-infrastructure MCP suite',
      tag: 'Rust MCP servers',
      tone: 'plum',
      description:
        'A shared toolkit for agents that work together on one machine: a claim and lease broker, a service catalogue with health checks, a durable event inbox, a credential-injecting gateway, a run and change ledger, and a headless browser QA server.',
      href: 'https://github.com/niels-emmer/agent-infra',
      linkLabel: 'View on GitHub',
    },
    {
      name: 'Tuya LAN MCP bridge',
      tag: 'MCP server',
      tone: 'electric',
      description:
        'Local-only control of Tuya smart devices, including a segment-addressable light bar — discovery, state reads, and per-segment painting without a cloud round-trip.',
      href: 'https://github.com/niels-emmer/tuya-mcp',
      linkLabel: 'View on GitHub',
    },
    {
      name: 'Private-mail MCP bridge',
      tag: 'MCP server',
      tone: 'flame',
      description:
        'Exposes a private email inbox to the agent over a LAN-only bridge, with a push notification hook for new mail.',
      href: 'https://github.com/niels-emmer/protonbridge-mcp',
      linkLabel: 'View on GitHub',
    },
    {
      name: 'Shared to-do MCP server',
      tag: 'MCP server',
      tone: 'jade',
      description:
        'A small shared task list backed by SQLite, exposed over MCP so the team keeps it current from email and conversations.',
      href: 'https://github.com/niels-emmer/mcp-todolist',
      linkLabel: 'View on GitHub',
    },
    {
      name: 'Matrix admin MCP server',
      tag: 'MCP server',
      tone: 'beam',
      description:
        'An agent-installable MCP server for administering a self-hosted Matrix homeserver — users, rooms, and tokens over stdio or HTTP.',
      href: 'https://github.com/niels-emmer/dendrite-admin-mcp',
      linkLabel: 'View on GitHub',
    },
  ] satisfies PortfolioItem[],

  // CONTENT_ROUTINES

};

export type Marvin = typeof marvin;
