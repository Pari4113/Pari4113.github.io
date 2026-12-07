export const profile = {
  name: "Paridhi Patel",
  role: "Data Engineer",
  tagline:
    "I build reliable data pipelines, warehouse models, and LLM-powered tools that turn raw data into decisions.",
  location: "Austin, TX",
  email: "patelparidhi33@gmail.com",
  github: "https://github.com/Pari4113",
  linkedin: "https://linkedin.com/in/paridhipatel",
  resumeHref: "/resume.pdf",
  summary:
    "Databricks-certified Data Engineer with 3+ years of combined full-time and internship experience building ETL/ELT pipelines and star-schema warehouse models with Spark (PySpark, Spark SQL), SQL, Python, and Airflow on Azure Databricks. Now migrating legacy SQL Server data to Databricks and automating data quality testing; made daily reconciliation over 6x faster at one-sixth the compute cost.",
};

export type Experience = {
  role: string;
  org: string;
  period: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    role: "Data Engineer Intern (Cloud Systems, ML & AI)",
    org: "Farm Credit Bank of Texas",
    period: "Jun 2026 – Present",
    bullets: [
      "Build PySpark, Spark SQL, and Delta Live Tables pipelines and star-schema warehouse models for sensitive financial data on Azure Databricks under Unity Catalog access controls, with unit tests and code review.",
      "Migrate 722 fields from a legacy SQL Server database into Azure Databricks as part of the team effort to retire the legacy system.",
      "Engineer a hash-based reconciliation engine that replaced 15 standalone scripts, cutting daily runtime 84%+ (3-4 hours to 28 minutes) and compute cost 83% ($6 to $1/day).",
      "Maintain a config-driven data quality engine that replaced 250+ SQL validation scripts and checks high-volume data (200+ tables, 30M+ records) via Databricks jobs, now extended to Microsoft Fabric.",
      "Deliver a Databricks SQL Data Quality Dashboard that the bank and 12 associations use to track failed checks.",
      "Develop an MCP-based AI agent that converts natural-language questions into governed SQL and diagnoses the root cause of failed quality checks, routing LLM requests across models through Databricks AI Gateway.",
    ],
  },
  {
    role: "Software Engineer Intern",
    org: "Tydii",
    period: "Aug 2025 – Jun 2026",
    bullets: [
      "Replaced a paper waitlist with a validated online application and staff admin portal that handled 100 applications.",
      "Designed the PostgreSQL database schema and deployed the Node.js/Express app with Docker to AWS (EC2/ECS) through CircleCI CI/CD, delivering in Agile sprints tracked in Jira with code handover documentation.",
    ],
  },
  {
    role: "Operations Intern (Data Analysis)",
    org: "University of Texas at Arlington",
    period: "May 2024 – May 2025",
    bullets: [
      "Translated admissions reporting requirements from stakeholders into 5 dashboards (Power BI, SQL) on applicant demographics and enrollment trends, refreshed daily from source data.",
      "Automated admissions data cleaning, validation, and transformation in Python, cutting manual effort 60% and report turnaround 33%.",
    ],
  },
  {
    role: "Data Engineer",
    org: "AXISRAY",
    period: "Jul 2022 – Jul 2023",
    bullets: [
      "Built production batch ETL pipelines in Python, SQL, and Airflow that load star-schema warehouse tables and ingest YOLOv5 vehicle detection output for traffic congestion analytics, cutting failed pipeline runs 25%.",
      "Optimized heavy transformations as distributed PySpark jobs with partitioning, broadcast joins, and caching, cutting query time 35%.",
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  bullets: string[];
  stack: string[];
  repo?: string;
};

export const projects: Project[] = [
  {
    title: "Loan Default Risk Pipeline",
    description:
      "End-to-end Databricks Medallion pipeline over 1.34M loan records, with a star-schema Gold layer and MLflow-tracked risk models.",
    bullets: [
      "Engineered a Medallion-architecture pipeline moving 1.34M loan records through Bronze, Silver, and Gold Delta tables, modeling the Gold layer as a star schema to train 3 MLflow-tracked risk models (best AUC 0.70).",
    ],
    stack: ["Databricks", "PySpark", "Delta Lake", "MLflow"],
    repo: "https://github.com/Pari4113/loan-risk-pipeline",
  },
  {
    title: "Loan Risk Text-to-SQL Chatbot",
    description:
      "Plain-English questions over the scored Delta tables, for non-technical users.",
    bullets: [
      "Developed a Text-to-SQL chatbot on Databricks ai_query (Llama 3.3 70B) that converts plain-English questions into SQL over the scored Delta tables, giving non-technical users self-service access to default-risk scores and tiers.",
    ],
    stack: ["Databricks ai_query", "Llama 3.3 70B", "Text-to-SQL"],
    repo: "https://github.com/Pari4113/loan-risk-chatbot",
  },
  {
    title: "AI ETL Orchestrator Agent",
    description:
      "An AI agent that plans and runs Medallion ETL pipelines and scores every run against a data quality scorecard.",
    bullets: [
      "Automated 3-layer Medallion ETL on DuckDB with a LangChain agent that plans and runs each pipeline from plain-English instructions.",
      "Designed a 12-check data quality scorecard spanning 6 categories (completeness, validity, volume, uniqueness, referential integrity, accuracy) that routes failures by confidence score, with real-time Streamlit monitoring and AI-generated run summaries.",
    ],
    stack: ["Python", "LangChain", "Groq", "DuckDB", "Streamlit"],
    repo: "https://github.com/Pari4113/ai-etl-orchestrator-agent",
  },
];

export const skills: { category: string; items: string[] }[] = [
  {
    category: "Data Engineering",
    items: ["SQL", "Python", "PySpark", "Spark SQL", "ETL/ELT", "Data Warehousing", "Data Modeling", "Delta Lake", "Delta Live Tables", "Airflow", "Dbt"],
  },
  {
    category: "Azure & Microsoft",
    items: ["Azure Databricks", "Unity Catalog", "Medallion/Lakehouse", "Microsoft Fabric", "OneLake", "Power BI"],
  },
  {
    category: "Data Quality & Governance",
    items: ["Data validation", "Reconciliation", "Monitoring", "Root-cause analysis", "Data governance", "Access controls"],
  },
  {
    category: "Engineering Practices",
    items: ["Git/GitHub", "CI/CD (CircleCI, Jenkins)", "Docker", "Bash", "Unit testing", "Code review", "Agile/Scrum", "Jira"],
  },
  {
    category: "Databases & Cloud",
    items: ["PostgreSQL", "MySQL", "MongoDB", "AWS (S3, EC2, ECS, RDS)"],
  },
  {
    category: "AI & ML",
    items: ["MLflow", "LangChain", "Model Context Protocol (MCP)", "Databricks AI Gateway", "Text-to-SQL", "Prompt engineering"],
  },
];

export const education = [
  {
    title: "Databricks Certified Data Engineer Associate",
    org: "Databricks",
    period: "2026",
  },
  {
    title: "M.S. Computer Science",
    org: "University of Texas at Arlington · GPA 3.83/4.0",
    period: "Aug 2023 – May 2025",
  },
  {
    title: "B.E. Computer Engineering",
    org: "Gujarat Technological University · GPA 9.55/10",
    period: "Aug 2019 – May 2023",
  },
];
