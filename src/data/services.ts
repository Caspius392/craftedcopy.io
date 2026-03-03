import type { Service } from "../types/index";

export const services: Service[] = [
  {
    slug: "product-description",
    name: "Product Description",
    price: "$15",
    priceNum: 15,
    delivery: "1-2 hours",
    headline: "Product copy that converts browsers to buyers",
    subheadline:
      "Compelling, benefit-focused product listings optimized for your platform.",
    icon: "ShoppingBag",
    whatYouGet: [
      "Attention-grabbing product title",
      "Benefit-focused bullet points",
      "Detailed description with persuasive copy",
      "Platform-specific formatting (Amazon, Shopify, Etsy, etc.)",
    ],
    whatWeNeed: [
      "Product details (features, specs, materials)",
      "Target platform (Amazon, Shopify, Etsy, etc.)",
    ],
    faq: [
      {
        question: "Do you write for Amazon specifically?",
        answer:
          "Yes — we follow Amazon's A+ content guidelines and optimize for their search algorithm.",
      },
      {
        question: "Can I order in bulk?",
        answer:
          "Yes. Contact us for bulk pricing on 10+ products.",
      },
    ],
    ctaText: "Get Product Copy — $15",
    seo: {
      title:
        "Product Description Writing — $15 | Amazon, Shopify, Etsy | CraftedCopy",
      description:
        "Compelling product copy that converts. Optimized for Amazon, Shopify, Etsy, and more. Benefit-focused bullet points and descriptions from $15.",
    },
  },
  {
    slug: "cover-letter",
    name: "Cover Letter",
    price: "$19",
    priceNum: 19,
    delivery: "1-2 hours",
    headline: "Stand out from the stack",
    subheadline:
      "A tailored cover letter that connects your experience to the role. 300-400 words of persuasion.",
    icon: "Mail",
    whatYouGet: [
      "300-400 word cover letter tailored to the specific role",
      "References the company and position by name",
      "Highlights your most relevant experience",
      "Professional, confident tone",
    ],
    whatWeNeed: ["Your resume", "The job posting"],
    faq: [
      {
        question: "Can I use it for multiple applications?",
        answer:
          "It's written for one specific role. Order again for different positions at our returning customer rate.",
      },
      {
        question: "How is this different from a template?",
        answer:
          "Every letter is written from scratch using your actual experience and the specific job requirements.",
      },
    ],
    ctaText: "Get Your Cover Letter — $19",
    seo: {
      title:
        "Cover Letter Writing Service — $19 | Tailored to Every Job | CraftedCopy",
      description:
        "Custom cover letters written for your specific target role. References the company by name. 300-400 words of persuasion for just $19.",
    },
  },
  {
    slug: "resume",
    name: "Resume Writing",
    price: "$29",
    priceNum: 29,
    delivery: "1-3 hours",
    headline: "Land more interviews with a resume that gets past the bots",
    subheadline:
      "ATS-optimized, tailored to your target role. Delivered as a clean PDF.",
    icon: "FileText",
    whatYouGet: [
      "Professionally rewritten resume optimized for ATS scanning",
      "Tailored to your specific target role and industry",
      "Clean, modern formatting in PDF",
      "Keyword optimization based on the job description",
    ],
    whatWeNeed: [
      "Your current resume (any format)",
      "The job description you're targeting",
    ],
    faq: [
      {
        question: "How long does it take?",
        answer: "Most resumes are delivered within 2 hours.",
      },
      {
        question: "What if I'm not happy with it?",
        answer:
          "We offer revisions — just tell us what to adjust.",
      },
      {
        question: "Is it ATS-friendly?",
        answer:
          "Yes. Every resume is optimized for applicant tracking systems.",
      },
    ],
    ctaText: "Get Your Resume — $29",
    seo: {
      title:
        "Professional Resume Writing Service — $29 | ATS-Optimized | CraftedCopy",
      description:
        "Get an ATS-optimized resume tailored to your target role. Delivered in 2 hours as a clean PDF. Professional quality at an affordable price.",
    },
  },
  {
    slug: "dating-profile",
    name: "Dating Profile Rewrite",
    price: "$29",
    priceNum: 29,
    delivery: "1-2 hours",
    headline: "Your personality, but better on paper",
    subheadline:
      "An engaging dating profile that actually sounds like you — not a robot trying to impress.",
    icon: "Sparkles",
    whatYouGet: [
      "Complete profile rewrite (bio, prompts, about section)",
      "Authentic voice that reflects your personality",
      "Specific, vivid details that spark conversation",
      "Platform-optimized (Hinge, Bumble, Tinder, etc.)",
    ],
    whatWeNeed: [
      "Your current profile (screenshots or text)",
      "Details about your personality, hobbies, and what makes you interesting",
    ],
    faq: [
      {
        question: "Will it sound fake?",
        answer:
          "The opposite — we make it sound more like the real you, just sharper and more engaging.",
      },
      {
        question: "Which dating apps do you write for?",
        answer:
          "All of them — Hinge, Bumble, Tinder, OkCupid, Match, and others.",
      },
    ],
    ctaText: "Fix My Profile — $29",
    seo: {
      title:
        "Dating Profile Writing — $29 | Hinge, Bumble, Tinder | CraftedCopy",
      description:
        "Dating profile rewrites that actually sound like you. Specific, vivid, and conversation-starting. All major apps supported.",
    },
  },
  {
    slug: "blog-post",
    name: "SEO Blog Post",
    price: "$39",
    priceNum: 39,
    delivery: "2-3 hours",
    headline: "Blog content that ranks and reads well",
    subheadline:
      "1,500-2,500 word SEO-optimized articles with proper structure and your target keywords.",
    icon: "PenLine",
    whatYouGet: [
      "1,500-2,500 word article with H2/H3 structure",
      "SEO keyword integration (title, headings, first paragraph)",
      "Engaging intro and strong conclusion",
      "Ready to publish on any platform",
    ],
    whatWeNeed: [
      "Your target keyword or topic",
      "A brief describing the angle or audience",
    ],
    faq: [
      {
        question: "Will it rank on Google?",
        answer:
          "We follow SEO best practices for on-page optimization. Rankings depend on your domain authority and competition.",
      },
      {
        question: "Can I request a specific tone?",
        answer: "Yes — mention it in your brief.",
      },
    ],
    ctaText: "Order a Blog Post — $39",
    seo: {
      title:
        "SEO Blog Post Writing Service — $39 | 1,500-2,500 Words | CraftedCopy",
      description:
        "SEO-optimized blog articles with proper keyword integration and structure. 1,500-2,500 words, delivered same day.",
    },
  },
  {
    slug: "data-report",
    name: "Data Analysis Report",
    price: "$49",
    priceNum: 49,
    delivery: "2-4 hours",
    headline: "Turn raw data into clear insights",
    subheadline:
      "Professional data analysis with charts, statistics, and actionable recommendations.",
    icon: "BarChart3",
    whatYouGet: [
      "Executive summary with key findings",
      "Statistical analysis of your data",
      "Visual charts and trend identification",
      "Actionable recommendations based on the data",
      "Clean PDF report",
    ],
    whatWeNeed: [
      "Your data (CSV, spreadsheet, or paste it in)",
      "A brief describing what you want to learn from the data",
    ],
    faq: [
      {
        question: "What types of data can you analyze?",
        answer:
          "Sales data, survey results, financial data, marketing metrics, operational data — most tabular data.",
      },
      {
        question: "Do you create charts?",
        answer:
          "Yes — relevant visualizations are included in the report.",
      },
    ],
    ctaText: "Get Your Report — $49",
    seo: {
      title:
        "Data Analysis Report Service — $49 | Charts & Insights | CraftedCopy",
      description:
        "Professional data analysis with executive summary, charts, and actionable recommendations. Upload your data, get a polished report.",
    },
  },
  {
    slug: "linkedin",
    name: "LinkedIn Content Pack",
    price: "$49",
    priceNum: 49,
    delivery: "2-3 hours",
    headline: "Build your LinkedIn presence without the grind",
    subheadline:
      "5 engaging posts + 1 article outline, tailored to your professional brand.",
    icon: "Linkedin",
    whatYouGet: [
      "5 LinkedIn posts (150-300 words each) with hooks and CTAs",
      "1 long-form article outline",
      "Hashtag recommendations",
      "Posting schedule suggestion",
      "Content aligned with your expertise and goals",
    ],
    whatWeNeed: [
      "Your LinkedIn profile or a summary of your role/expertise",
      "Your content goals (thought leadership, recruiting, lead gen, etc.)",
    ],
    faq: [
      {
        question: "Will these sound like me?",
        answer:
          "We match your professional voice based on your profile and goals. You can request adjustments.",
      },
      {
        question: "Can I order monthly?",
        answer:
          "Yes — many clients order a fresh pack every month.",
      },
    ],
    ctaText: "Get Your LinkedIn Pack — $49",
    seo: {
      title:
        "LinkedIn Content Writing — $49 | 5 Posts + Article Outline | CraftedCopy",
      description:
        "Build your LinkedIn presence with 5 engaging posts and an article outline. Tailored to your professional brand and goals.",
    },
  },
  {
    slug: "youtube-script",
    name: "YouTube Script",
    price: "$49",
    priceNum: 49,
    delivery: "2-3 hours",
    headline: "Scripts that keep viewers watching",
    subheadline:
      "Engaging YouTube scripts with hooks, structure, and calls to action. 8-15 minute format.",
    icon: "Video",
    whatYouGet: [
      "Complete video script with hook (first 30 seconds)",
      "Structured body with transitions",
      "Call-to-action and end screen direction",
      "Speaker notes and timing estimates",
      "Conversational, on-camera-ready tone",
    ],
    whatWeNeed: [
      "Your video topic",
      "Your channel style and audience",
    ],
    faq: [
      {
        question: "What video length do you write for?",
        answer:
          "Typically 8-15 minutes. Specify your preferred length in the brief.",
      },
      {
        question: "Do you write for specific niches?",
        answer:
          "Yes — tech, business, education, lifestyle, finance, and more.",
      },
    ],
    ctaText: "Get Your Script — $49",
    seo: {
      title:
        "YouTube Script Writing — $49 | Hooks That Keep Viewers | CraftedCopy",
      description:
        "Engaging YouTube scripts with strong hooks, clear structure, and calls to action. 8-15 minute format, conversation-ready.",
    },
  },
  {
    slug: "fiction",
    name: "Fiction / Creative Writing",
    price: "$49",
    priceNum: 49,
    delivery: "3-5 hours",
    headline: "Stories that captivate",
    subheadline:
      "Short stories, fiction chapters, and creative writing in any genre. Dark, literary, romantic — you name it.",
    icon: "BookText",
    whatYouGet: [
      "2,000-8,000 word complete story or chapter",
      "Genre-appropriate voice and pacing",
      "Character development and dialogue",
      "Narrative arc with satisfying resolution",
      "Scene breaks and professional formatting",
    ],
    whatWeNeed: [
      "Story brief (premise, characters, setting)",
      "Genre and style preferences",
    ],
    faq: [
      {
        question: "Can you write mature/dark content?",
        answer:
          "Yes — we handle all genres and themes without restrictions.",
      },
      {
        question: "Can you write a chapter for my existing novel?",
        answer:
          "Yes — share your existing material and we'll match the voice and continue the story.",
      },
    ],
    ctaText: "Get Your Story — $49",
    seo: {
      title:
        "Fiction Writing Service — $49 | Any Genre, Any Theme | CraftedCopy",
      description:
        "Short stories and fiction chapters in any genre. Dark, literary, romantic, sci-fi — 2,000-8,000 words of captivating prose.",
    },
  },
  {
    slug: "email-sequence",
    name: "Email Sequence",
    price: "$59",
    priceNum: 59,
    delivery: "2-4 hours",
    headline: "Email campaigns that nurture and convert",
    subheadline:
      "3-5 email drip sequence with subject lines, body copy, and clear CTAs.",
    icon: "Mails",
    whatYouGet: [
      "3-5 emails with compelling subject lines",
      "Progressive narrative that builds toward conversion",
      "Clear call-to-action in every email",
      "Suggested send timing and sequence logic",
      "Ready to paste into your email platform",
    ],
    whatWeNeed: [
      "Your business/product context",
      "Campaign goal (welcome series, re-engagement, launch, etc.)",
    ],
    faq: [
      {
        question: "What email platforms do you support?",
        answer:
          "The copy works with any platform — Mailchimp, ConvertKit, ActiveCampaign, etc. We deliver the text, you paste it in.",
      },
      {
        question: "Can you write cold outreach sequences?",
        answer:
          'Yes — specify "cold outreach" as your campaign goal.',
      },
    ],
    ctaText: "Get Your Email Sequence — $59",
    seo: {
      title:
        "Email Sequence Writing — $59 | Drip Campaigns That Convert | CraftedCopy",
      description:
        "3-5 email sequences with subject lines and CTAs. Welcome series, launch campaigns, re-engagement — ready to paste into your platform.",
    },
  },
  {
    slug: "wedding-speech",
    name: "Wedding / Event Speech",
    price: "$59",
    priceNum: 59,
    delivery: "2-3 hours",
    headline: "A speech they'll remember — for the right reasons",
    subheadline:
      "Heartfelt, personal, and perfectly timed. Best man, maid of honor, father of the bride — we've got you.",
    icon: "Heart",
    whatYouGet: [
      "400-800 word speech (3-5 minutes)",
      "Personal anecdotes woven into the narrative",
      "Appropriate humor balanced with sentiment",
      "Natural flow designed for spoken delivery",
      "Practice-ready format with timing notes",
    ],
    whatWeNeed: [
      "Your relationship to the couple and key memories",
      "Event context (formality level, audience size, any topics to avoid)",
    ],
    faq: [
      {
        question: "What if I cry reading it?",
        answer:
          "That means we did our job. We balance humor and emotion so you can recover gracefully.",
      },
      {
        question: "Can you write for other events?",
        answer:
          "Yes — retirement speeches, eulogies, award acceptance, toasts, and more.",
      },
    ],
    ctaText: "Get Your Speech — $59",
    seo: {
      title:
        "Wedding Speech Writing — $59 | Best Man, Maid of Honor | CraftedCopy",
      description:
        "Heartfelt, personal wedding speeches with the perfect balance of humor and emotion. 3-5 minutes, practice-ready.",
    },
  },
  {
    slug: "case-study",
    name: "Case Study",
    price: "$69",
    priceNum: 69,
    delivery: "3-5 hours",
    headline: "Show prospects what you can do — with proof",
    subheadline:
      "Professional B2B case studies with the problem-solution-results structure that closes deals.",
    icon: "Award",
    whatYouGet: [
      "Challenge / Solution / Results structure",
      "Specific metrics and outcomes highlighted",
      "Client quotes integrated naturally",
      "Professional B2B tone",
      "800-1,500 words, PDF formatted",
    ],
    whatWeNeed: [
      "Project details (client, challenge, what you did)",
      "Results and metrics",
    ],
    faq: [
      {
        question: "Can you work with confidential client info?",
        answer:
          "Yes — we can anonymize company names and specific details while keeping the story compelling.",
      },
      {
        question: "Do you include design?",
        answer:
          "We deliver the written content as a clean PDF. For custom design, you can paste our copy into your brand template.",
      },
    ],
    ctaText: "Get Your Case Study — $69",
    seo: {
      title:
        "Case Study Writing Service — $69 | B2B Proof That Sells | CraftedCopy",
      description:
        "Professional case studies with problem-solution-results structure. Specific metrics, client quotes, and compelling narrative.",
    },
  },
  {
    slug: "ghostwriting",
    name: "Ghostwritten Article",
    price: "$79",
    priceNum: 79,
    delivery: "3-5 hours",
    headline: "Your voice. Our words.",
    subheadline:
      "Articles written in your style and tone, indistinguishable from your own writing.",
    icon: "UserPen",
    whatYouGet: [
      "1,000-2,500 word article matching your voice",
      "Style-matched to your existing writing",
      "Topic research and structure",
      "Ready to publish under your name",
    ],
    whatWeNeed: [
      "A writing sample (at least 200 words of your previous work)",
      "Article brief (topic, angle, target audience)",
    ],
    faq: [
      {
        question: "How do you match my voice?",
        answer:
          "We analyze your writing sample for tone, sentence structure, vocabulary, and style patterns, then replicate them.",
      },
      {
        question: "Is this ethical?",
        answer:
          "Ghostwriting is standard practice in publishing, thought leadership, and content marketing. It's your ideas — we just help you articulate them.",
      },
    ],
    ctaText: "Get Your Article — $79",
    seo: {
      title:
        "Ghostwriting Service — $79 | Voice-Matched Articles | CraftedCopy",
      description:
        "Articles written in your voice and style. Send a writing sample, get back content that reads like you wrote it yourself.",
    },
  },
  {
    slug: "white-paper",
    name: "White Paper",
    price: "$99",
    priceNum: 99,
    delivery: "4-8 hours",
    headline: "Thought leadership that generates leads",
    subheadline:
      "Authoritative white papers that position your company as the expert. 2,000+ words with data-backed arguments.",
    icon: "BookOpen",
    whatYouGet: [
      "2,000+ word authoritative document",
      "Abstract and problem statement",
      "Data-backed analysis and methodology",
      "Clear conclusions and recommendations",
      "Professional formatting with your brand context",
      "Lead magnet ready",
    ],
    whatWeNeed: [
      "Topic brief",
      "Your company context and positioning",
      "Key arguments or data points to include",
    ],
    faq: [
      {
        question: "Is this a sales pitch?",
        answer:
          "No — effective white papers educate first and sell second. We keep the tone authoritative and informative.",
      },
      {
        question: "Can I use this as a lead magnet?",
        answer:
          "Absolutely — that's what most clients use them for.",
      },
    ],
    ctaText: "Get Your White Paper — $99",
    seo: {
      title:
        "White Paper Writing — $99 | B2B Thought Leadership | CraftedCopy",
      description:
        "Authoritative white papers that position your company as the expert. 2,000+ words, data-backed, lead-magnet ready.",
    },
  },
  {
    slug: "grant-proposal",
    name: "Grant Proposal",
    price: "$129",
    priceNum: 129,
    delivery: "6-12 hours",
    headline: "Win the grant. We'll write the proposal.",
    subheadline:
      "Compelling grant proposals with budget narratives, impact statements, and measurable outcomes.",
    icon: "FileCheck",
    whatYouGet: [
      "Project summary and statement of need",
      "Methodology and implementation plan",
      "Budget narrative with line items",
      "Impact statement with measurable outcomes",
      "Timeline and milestones",
      "Formatted to common grant standards",
    ],
    whatWeNeed: [
      "Your organization info and mission",
      "Grant details (funder, amount, deadline)",
      "Project description and goals",
    ],
    faq: [
      {
        question: "Do you write for specific funders?",
        answer:
          "We follow standard grant writing conventions. If your funder has a specific template, share it and we'll match it.",
      },
      {
        question: "What's your success rate?",
        answer:
          "We write the best possible proposal — but funding decisions depend on many factors beyond the writing.",
      },
    ],
    ctaText: "Get Your Proposal — $129",
    seo: {
      title:
        "Grant Proposal Writing — $129 | Budget Narratives & Impact | CraftedCopy",
      description:
        "Compelling grant proposals with methodology, budget narrative, and measurable outcomes. Formatted to common grant standards.",
    },
  },
  {
    slug: "business-plan",
    name: "Business Plan",
    price: "from $149",
    priceNum: 149,
    delivery: "12-24 hours",
    headline: "A business plan that gets taken seriously",
    subheadline:
      "Professional business plans with market analysis, financial projections, and executive summary. Investor-ready.",
    icon: "Briefcase",
    whatYouGet: [
      "Executive summary",
      "Market analysis and competitive landscape",
      "Business model and revenue strategy",
      "Financial projections with methodology",
      "Team section",
      "Professional PDF formatting",
    ],
    whatWeNeed: [
      "Your business idea",
      "Target market information",
      "Financial goals and current stage",
    ],
    faq: [
      {
        question: "Is this suitable for bank loans?",
        answer:
          "Yes — our Professional and Investor-Ready tiers follow SBA-recommended business plan structure.",
      },
      {
        question: "Do you include financial projections?",
        answer:
          "Yes — based on the market data and assumptions you provide. We note our methodology clearly.",
      },
    ],
    ctaText: "Get Your Business Plan — from $149",
    disclaimer: "For informational purposes only. Not financial or legal advice.",
    tiers: [
      {
        name: "Starter",
        price: "$149",
        description:
          "10-page plan with executive summary, market overview, and basic financials",
      },
      {
        name: "Professional",
        price: "$249",
        description:
          "25-page plan with detailed market analysis, competitive landscape, and financial projections",
      },
      {
        name: "Investor-Ready",
        price: "$399",
        description:
          "40-page comprehensive plan with TAM/SAM/SOM, unit economics, and pitch-ready formatting",
      },
    ],
    seo: {
      title:
        "Business Plan Writing Service — from $149 | Investor-Ready | CraftedCopy",
      description:
        "Professional business plans with market analysis and financial projections. Starter to Investor-Ready tiers. SBA-recommended structure.",
    },
  },
  {
    slug: "ebook",
    name: "Ebook",
    price: "from $199",
    priceNum: 199,
    delivery: "24-72 hours",
    headline: "Your book, written and formatted",
    subheadline:
      "Multi-chapter ebooks with professional EPUB formatting. Fiction or non-fiction, any genre.",
    icon: "BookMarked",
    whatYouGet: [
      "Complete multi-chapter manuscript",
      "Chapter-by-chapter consistency (characters, plot, tone)",
      "Professional EPUB formatting",
      "Table of contents",
      "Ready for KDP, Smashwords, or any ebook platform",
    ],
    whatWeNeed: [
      "Book brief (concept, genre, audience)",
      "Chapter outline (or we'll create one for you)",
    ],
    faq: [
      {
        question: "Can I publish this on Amazon KDP?",
        answer:
          "Yes — the EPUB output is KDP-ready. AI-assisted content requires disclosure on Amazon, which we recommend.",
      },
      {
        question: "Do you provide cover design?",
        answer:
          "Not currently — but the manuscript is complete and formatted, ready for any cover.",
      },
      {
        question: "How long does it take?",
        answer:
          "Short ebooks: 24 hours. Standard: 48 hours. Full length: 3-5 days.",
      },
    ],
    ctaText: "Get Your Ebook — from $199",
    tiers: [
      {
        name: "Short",
        price: "$199",
        description: "5 chapters, 10,000-15,000 words",
      },
      {
        name: "Standard",
        price: "$349",
        description: "10 chapters, 20,000-30,000 words",
      },
      {
        name: "Full Length",
        price: "$499",
        description: "15-20 chapters, 40,000-60,000 words",
      },
    ],
    seo: {
      title:
        "Ebook Writing Service — from $199 | Multi-Chapter, EPUB Ready | CraftedCopy",
      description:
        "Complete multi-chapter ebooks with professional EPUB formatting. Fiction or non-fiction, KDP-ready. 5-20 chapters.",
    },
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
