export type ProjectCategory =
  | "Analytics"
  | "Modeling"
  | "Strategy"
  | "Visualization";

export type ProjectVisualKey = "sales" | "churn" | "supply" | "marketing";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  client: string;
  summary: string;
  tags: string[];
  tools: string[];
  duration: string;
  role: string;
  featured?: boolean;
  visual: ProjectVisualKey;
  metrics: { value: string; label: string }[];
  challenge: string;
  approach: string[];
  outcome: string;
};

export const projects: Project[] = [
  {
    id: "retail-revenue",
    title: "Retail revenue, decoded",
    category: "Analytics",
    year: "2025",
    client: "Mosaic Home · Retail",
    summary:
      "A Power BI command centre that turned 42 stores of scattered sales data into one clear view — and uncovered a 15% seasonal revenue opportunity.",
    tags: ["Power BI", "SQL", "DAX"],
    tools: ["SQL", "Power BI", "DAX", "Excel"],
    duration: "6 weeks",
    role: "Lead data analyst",
    featured: true,
    visual: "sales",
    metrics: [
      { value: "15%", label: "seasonal revenue opportunity" },
      { value: "42", label: "stores unified in one model" },
      { value: "6 hrs", label: "of weekly reporting saved" },
    ],
    challenge:
      "Leadership had weekly revenue numbers, but no reliable way to see which stores, categories, or seasons were creating value. Reporting lived in a dozen spreadsheets, and decisions were being made on last month's picture.",
    approach: [
      "Modelled sales, returns, and inventory data in SQL into one trusted, store-level dataset.",
      "Built a Power BI command centre with scorecards for revenue, margin, and sell-through.",
      "Added seasonal trend and category mix views so regional managers could self-serve answers.",
      "Ran a working session with commercial leads to prioritise the three insights worth acting on.",
    ],
    outcome:
      "The dashboard became the Monday-morning source of truth. A clear Q4 outdoor-living opportunity led to a targeted seasonal campaign and an estimated 15% uplift in the category.",
  },
  {
    id: "customer-churn",
    title: "Why customers leave",
    category: "Modeling",
    year: "2025",
    client: "Orbit Subscription · SaaS",
    summary:
      "A retention deep-dive across 50,000+ subscription records, using Python and SQL to surface the behaviours that predict churn before it happens.",
    tags: ["Python", "SQL", "scikit-learn"],
    tools: ["Python", "pandas", "SQL", "scikit-learn"],
    duration: "8 weeks",
    role: "Data analyst",
    visual: "churn",
    metrics: [
      { value: "50k+", label: "customer records analysed" },
      { value: "8%", label: "reduction in monthly churn" },
      { value: "4", label: "actionable churn drivers" },
    ],
    challenge:
      "The retention team knew who had already left, but not which early behaviours signalled a customer was about to. Every save campaign was reactive, expensive, and hard to measure.",
    approach: [
      "Consolidated billing, product-usage, and support interactions into a clean customer-level view.",
      "Segmented customers by tenure, plan, and engagement to make cohorts comparable.",
      "Trained a churn model to rank the strongest predictive behaviours, then pressure-tested the results with the CX team.",
      "Translated the top drivers into a simple, tiered early-warning score for the success team.",
    ],
    outcome:
      "Four preventable signals explained most avoidable churn. A new onboarding intervention and usage nudge were introduced, supporting an 8% reduction in monthly churn.",
  },
  {
    id: "supply-chain",
    title: "The last-mile unblock",
    category: "Strategy",
    year: "2024",
    client: "Northline Logistics · Operations",
    summary:
      "A Tableau operations view that made delivery bottlenecks visible across three hubs — and helped the team cut shipping delays by 12%.",
    tags: ["Tableau", "Excel", "Operations"],
    tools: ["Tableau", "Advanced Excel", "SQL"],
    duration: "5 weeks",
    role: "Analytics consultant",
    visual: "supply",
    metrics: [
      { value: "12%", label: "reduction in shipping delays" },
      { value: "3", label: "hubs brought into one view" },
      { value: "18", label: "delivery routes benchmarked" },
    ],
    challenge:
      "Late deliveries were visible only after a customer complained. Hub teams tracked different metrics in different formats, so nobody could tell where a package was actually losing time.",
    approach: [
      "Mapped the order-to-delivery journey and standardised tracking definitions across hubs.",
      "Cleaned and joined dispatch, transit, and exception data in SQL and Excel.",
      "Designed a Tableau control tower showing dwell time, route performance, and delay reasons.",
      "Facilitated a weekly review rhythm focused on the two biggest sources of delay.",
    ],
    outcome:
      "The team redirected dispatch capacity during peak windows and renegotiated one consistently slow route. Average delays dropped by 12% within the first full quarter.",
  },
  {
    id: "marketing-spend",
    title: "A sharper media mix",
    category: "Visualization",
    year: "2024",
    client: "Field Notes Studio · Marketing",
    summary:
      "A cross-channel attribution dashboard that gave the marketing team a shared view of performance — and reallocated 22% of spend with confidence.",
    tags: ["Looker Studio", "BigQuery", "Storytelling"],
    tools: ["Looker Studio", "BigQuery", "Python"],
    duration: "4 weeks",
    role: "Analytics lead",
    visual: "marketing",
    metrics: [
      { value: "22%", label: "budget shifted to higher return" },
      { value: "7", label: "channels measured consistently" },
      { value: "1", label: "shared performance scorecard" },
    ],
    challenge:
      "Each marketing channel reported success by its own rules. The team was optimising for clicks while finance was asking about customer acquisition cost and payback.",
    approach: [
      "Defined a common measurement framework from impression through to paid conversion.",
      "Blended campaign, web, and CRM data into a single BigQuery reporting layer.",
      "Built a Looker Studio scorecard for channel efficiency, assisted conversions, and payback period.",
      "Created a decision guide for monthly budget reviews so the numbers led to action, not debate.",
    ],
    outcome:
      "With a shared definition of return, the team moved 22% of spend toward the two strongest channels. Reporting time fell from a two-day scramble to a 20-minute monthly review.",
  },
];

export type ArticleVisual = "sql" | "bi" | "ab";

export type Article = {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  visual: ArticleVisual;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
};

export const articles: Article[] = [
  {
    id: "clean-messy-data-sql",
    category: "SQL",
    title: "How to clean messy data in SQL",
    excerpt:
      "A practical, step-by-step guide to missing values, duplicates, and inconsistent formats — without losing the plot.",
    date: "Jun 12, 2026",
    readTime: "8 min read",
    visual: "sql",
    sections: [
      {
        heading: "Start with a profile, not a cleanup",
        paragraphs: [
          "Before you write a single UPDATE statement, understand the shape of the mess. Profiling is the cheapest form of quality assurance: it tells you which problems exist, how large they are, and whether they are systematic or random.",
          "I start every audit with counts, null rates, distinct values, and date ranges. A column does not need to be perfect before you use it — but you need to know how imperfect it is.",
        ],
        bullets: [
          "Count rows and distinct customer identifiers.",
          "Measure nulls by column, not just across the whole table.",
          "Check min, max, and distribution for every numeric field.",
          "Sample records at the edges of each date range.",
        ],
      },
      {
        heading: "Normalise labels before joining",
        paragraphs: [
          "Trailing spaces, inconsistent casing, and duplicate labels are a quiet source of inflated metrics. TRIM, LOWER, and a deliberate mapping table can fix most of this. Keep raw fields intact; create cleaned fields beside them so every transformation is reversible.",
          "For example, 'Nairobi', ' nairobi ', and 'NAIROBI' should not become three customer regions. A simple normalised expression in a CTE makes the intent obvious and keeps your final join safe.",
        ],
      },
      {
        heading: "Give duplicates a rule, not a guess",
        paragraphs: [
          "Duplicates are rarely all identical. Decide which record should win before you remove anything: the latest timestamp, the most complete record, or the one that passed validation. Express that rule in SQL so it can be reviewed.",
          "A ROW_NUMBER() window function is usually clearer than a chain of DISTINCT clauses. You can see exactly why one row survived and every row you discarded stays traceable in your audit query.",
        ],
      },
      {
        heading: "Leave an audit trail",
        paragraphs: [
          "The most underrated part of data cleaning is documenting it. Add a source row count, a final row count, and a short transformation log. Your future self — and anyone reviewing the numbers — will thank you.",
        ],
        bullets: [
          "Store the query, not just the output.",
          "Record why rows were excluded.",
          "Validate the result against a known benchmark.",
          "Write down the one business question this dataset serves.",
        ],
      },
    ],
  },
  {
    id: "power-bi-vs-tableau",
    category: "Tools",
    title: "Power BI vs. Tableau in 2026",
    excerpt:
      "An opinionated guide to choosing the right BI tool for your team, your budget, and your actual reporting habits.",
    date: "May 28, 2026",
    readTime: "6 min read",
    visual: "bi",
    sections: [
      {
        heading: "There is no universal winner",
        paragraphs: [
          "The right BI tool depends less on a feature checklist and more on who will open it on a Tuesday morning. Both Power BI and Tableau are excellent. They simply optimise for different ways of working.",
          "If your team lives in Microsoft 365, exports to Excel, and needs governed self-service, Power BI is often the lower-friction path. If visual exploration and a designer's control matter more than licence economics, Tableau still earns its keep.",
        ],
      },
      {
        heading: "Where Power BI wins",
        paragraphs: [
          "Power BI shines when modelling, governance, and distribution need to happen in one place. The semantic model is a first-class citizen, the Power Query experience is familiar to Excel users, and integration with Teams makes adoption easier.",
        ],
        bullets: [
          "Strong fit for Microsoft-heavy organisations.",
          "Excellent value at scale with Pro and Premium capacity.",
          "DAX rewards analysts who invest in the model.",
          "Publishing and row-level security are well documented.",
        ],
      },
      {
        heading: "Where Tableau wins",
        paragraphs: [
          "Tableau remains the tool I reach for when I do not yet know what the chart should be. Its drag-and-drop exploration rewards curiosity, and visual polish is easier to achieve without wrestling with layout containers.",
          "It is also a strong choice for mixed data environments and for teams who need to let stakeholders explore without exposing a model they do not understand.",
        ],
        bullets: [
          "Fast, fluid exploration of unfamiliar datasets.",
          "Excellent visual defaults and fine-grained control.",
          "Works well across many data platforms.",
          "Tableau Prep is a useful bridge for less technical teams.",
        ],
      },
      {
        heading: "My practical recommendation",
        paragraphs: [
          "Start with the number of people who will actually use it, then look at your existing data estate. A smaller team without a BI engineer should favour the tool with the gentler path to governed data. A mature analytics team should choose the one that makes iteration feel effortless.",
          "Most importantly: the tool is not the strategy. A clear metric definition in either product will beat a beautiful dashboard with no agreed question every time.",
        ],
      },
    ],
  },
  {
    id: "ab-test-significance",
    category: "Experimentation",
    title: "When “significant” isn't enough",
    excerpt:
      "Four questions I ask before shipping an A/B test result — because a p-value is not a business decision.",
    date: "May 09, 2026",
    readTime: "5 min read",
    visual: "ab",
    sections: [
      {
        heading: "Define the decision first",
        paragraphs: [
          "A test becomes useful the moment it has a decision attached. If the result is positive, do we ship, iterate, or test again in a new segment? If it is flat, is that a reason to stop or a signal that the idea needs a different execution?",
          "Writing that down before launch prevents the most common post-test debate: rearranging the interpretation to fit an existing opinion.",
        ],
      },
      {
        heading: "Check the experiment, not just the number",
        paragraphs: [
          "Statistical significance is a property of your test design. Sample ratio mismatch, instrumentation changes, user contamination, and a metric that moved halfway through the window can all make a clean p-value misleading.",
        ],
        bullets: [
          "Was randomisation stable across the full period?",
          "Did the sample split match the intended ratio?",
          "Were any events redefined after launch?",
          "Did you account for novelty and seasonality?",
        ],
      },
      {
        heading: "Ask whether the effect is meaningful",
        paragraphs: [
          "A 0.4% lift in conversion can be statistically real and commercially irrelevant. Pair significance with an effect size and a confidence interval, then compare that interval with the threshold your business actually cares about.",
          "This is where analytics becomes a conversation rather than a verdict. Bring the range, the assumptions, and the decision maker into the same room.",
        ],
      },
      {
        heading: "Ship with a measurement plan",
        paragraphs: [
          "The test does not end when it reaches significance. Track the winning variant after rollout, watch for novelty decay, and check whether the improvement holds across key segments. The goal is not a result; it is a durable improvement.",
        ],
      },
    ],
  },
];
