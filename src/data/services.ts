import { Calculator, ShieldCheck, BookOpen, LineChart } from "lucide-react";

export const servicesData = [
  {
    slug: "tax-planning",
    icon: Calculator,
    title: "Tax Planning",
    shortDesc: "Strategic tax optimization to minimize liability and maximize returns across all jurisdictions.",
    description: "Our comprehensive tax planning services help businesses and individuals minimize their tax burden through strategic planning, compliance management, and proactive advisory. We stay ahead of changing tax laws to ensure you're always optimized.",
    benefits: [
      { title: "Reduce Tax Liability", desc: "Identify deductions, credits, and strategies to legally minimize your tax exposure." },
      { title: "Ensure Compliance", desc: "Stay current with federal, state, and international tax regulations." },
      { title: "Save Time", desc: "Let our experts handle the complexity so you can focus on your business." },
      { title: "Strategic Planning", desc: "Proactive year-round planning, not just year-end filing." },
    ],
    process: ["Initial Consultation", "Financial Analysis", "Strategy Development", "Implementation", "Ongoing Monitoring"],
    faqs: [
      { q: "How often should I review my tax strategy?", a: "We recommend quarterly reviews to adapt to business changes and regulatory updates." },
      { q: "Do you handle multi-state taxation?", a: "Yes, we specialize in multi-state and international tax compliance and optimization." },
      { q: "Can you help with R&D tax credits?", a: "Absolutely. We help qualifying businesses identify and claim R&D credits effectively." },
    ],
  },
  {
    slug: "audit-assurance",
    icon: ShieldCheck,
    title: "Audit & Assurance",
    shortDesc: "Comprehensive audit services that ensure compliance and build stakeholder confidence.",
    description: "Our audit and assurance practice provides independent, objective assessments of your financial statements. We help organizations enhance credibility, improve operations, and meet regulatory requirements with confidence.",
    benefits: [
      { title: "Stakeholder Confidence", desc: "Independent verification that builds trust with investors and partners." },
      { title: "Regulatory Compliance", desc: "Meet all audit requirements for your industry and jurisdiction." },
      { title: "Risk Identification", desc: "Uncover potential issues before they become problems." },
      { title: "Process Improvement", desc: "Gain insights to strengthen internal controls and operations." },
    ],
    process: ["Engagement Planning", "Risk Assessment", "Fieldwork & Testing", "Findings Review", "Report Delivery"],
    faqs: [
      { q: "How long does a typical audit take?", a: "Depending on complexity, audits typically take 4-8 weeks from planning to final report." },
      { q: "What types of audits do you perform?", a: "We conduct financial statement audits, compliance audits, internal audits, and SOC examinations." },
      { q: "Will the audit disrupt our operations?", a: "We design our approach to minimize disruption while maintaining thoroughness." },
    ],
  },
  {
    slug: "bookkeeping",
    icon: BookOpen,
    title: "Bookkeeping",
    shortDesc: "Precise, technology-driven bookkeeping that keeps your financials clean and current.",
    description: "Our modern bookkeeping services combine expert oversight with cutting-edge technology to deliver accurate, timely financial records. From daily transactions to monthly reconciliations, we keep your books in perfect order.",
    benefits: [
      { title: "Accuracy Guaranteed", desc: "Meticulous record-keeping with multiple layers of quality control." },
      { title: "Real-Time Visibility", desc: "Cloud-based systems give you 24/7 access to your financial data." },
      { title: "Cost Effective", desc: "Professional bookkeeping without the overhead of a full-time hire." },
      { title: "Scalable Solutions", desc: "Our services grow with your business needs." },
    ],
    process: ["Setup & Integration", "Data Migration", "Daily Processing", "Monthly Reconciliation", "Reporting & Review"],
    faqs: [
      { q: "What software do you support?", a: "We work with QuickBooks, Xero, FreshBooks, and most major accounting platforms." },
      { q: "Can you handle accounts payable and receivable?", a: "Yes, full AP/AR management is included in our comprehensive bookkeeping packages." },
      { q: "How quickly can you get started?", a: "Most clients are fully onboarded within 1-2 weeks." },
    ],
  },
  {
    slug: "financial-consulting",
    icon: LineChart,
    title: "Financial Consulting",
    shortDesc: "Data-informed advisory to help you make confident decisions and accelerate growth.",
    description: "Our financial consulting practice provides strategic guidance for businesses at every stage. From financial modeling and forecasting to M&A advisory and capital strategy, we help you make decisions backed by data and expertise.",
    benefits: [
      { title: "Data-Driven Decisions", desc: "Transform financial data into actionable business intelligence." },
      { title: "Growth Strategy", desc: "Financial modeling and forecasting to support expansion plans." },
      { title: "Risk Management", desc: "Identify and mitigate financial risks before they impact your business." },
      { title: "Expert Guidance", desc: "Access seasoned advisors who understand your industry." },
    ],
    process: ["Discovery Session", "Data Analysis", "Strategy Formulation", "Presentation & Alignment", "Execution Support"],
    faqs: [
      { q: "What size businesses do you consult for?", a: "We work with startups through mid-market companies, typically $1M-$100M in revenue." },
      { q: "Do you help with fundraising?", a: "Yes, we assist with financial modeling, pitch preparation, and due diligence for fundraising rounds." },
      { q: "Can you provide fractional CFO services?", a: "Absolutely. Our fractional CFO service gives you executive-level financial leadership on a flexible basis." },
    ],
  },
];
