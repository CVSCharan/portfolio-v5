import { db } from "../src/prisma/db"
import { normalizeSkill, recordKey } from "../lib/portfolio-records"
import { portfolioDatabaseUrl } from "../lib/database-url";

async function main() {
  portfolioDatabaseUrl("maintenance");
  const email = "charan.cvs@gmail.com"
  const existingUser = await db.orm.public.User.where({ email }).select("id").first()
  if (!existingUser) await db.orm.public.User.create({
    name: "CVS Charan",
    email,
    bio: "AI-Augmented Full-Stack Developer with a strong foundation in Data Analytics. I specialize in building intelligent and scalable web and mobile applications that leverage LLMs, prompt engineering, and AI automation. Experienced in integrating OpenAI APIs, LangChain/N8N, and Pinecone into dynamic real-world solutions. Adept at transforming business needs into impactful user-facing experiences using React, Node.js, and modern cloud tooling.",
    story: "My journey into software engineering is rooted in my academic background in Physics. Through my Master's at VIT University and my research fellowship at Mahindra University (where I focused on Solar Cells and High Entropy Alloys), I developed a deep appreciation for complex systems and data analysis. The transition to Full-Stack Development and AI integration felt like a natural progression—applying rigorous analytical thinking to build scalable, intelligent digital experiences. I believe in pushing the boundaries of what web applications can do by leveraging Large Language Models, prompt engineering, and modern cloud architecture.",
  });

  const educationList = [
    {
      degree: "Research Fellowship, Teaching Assistantship - Physics (Solar Cells / HEA)",
      institution: "Mahindra University, Hyderabad",
      period: "2022",
      description: "Conducted research on Solar Cells and High Entropy Alloys (HEA). Assisted in teaching and guiding physics experiments."
    },
    {
      degree: "MS/MSc (Master of Science) - Physics",
      institution: "VIT University, Vellore",
      period: "2021",
      description: "Completed MSc review project and advanced physics coursework with a CGPA of 7.2. Developed strong analytical and data modeling skills."
    },
    {
      degree: "CCBP 4.0 Intensive",
      institution: "NxtWave, Hyderabad",
      period: "2022",
      description: "Learning 4.0 Technologies - Full Stack Web Development."
    }
  ]

  const educationRows = await db.orm.public.Education.select("degree", "institution", "period").all()
  const educationKeys = new Set(educationRows.map(({ degree, institution, period }) => recordKey(degree, institution, period)))
  for (const edu of educationList) {
    const key = recordKey(edu.degree, edu.institution, edu.period)
    if (educationKeys.has(key)) continue
    await db.orm.public.Education.create(edu)
    educationKeys.add(key)
  }


  const experiences = [
    {
      title: "Senior Data Analyst",
      company: "Ninex Corp Pvt. Ltd.",
      period: "Apr 2026 - Present",
      description: "Implemented robust data pipelines and optimized large dataset rendering using cursor-based pagination and TanStack Query caching for the analytics dashboard. Developed Super Admin and Vendor Admin portals using Next.js, React, TypeScript, Tailwind CSS, and AG Grid. Built secure Role-Based Access Control (RBAC) and REST APIs using Bun, ElysiaJS, Prisma, and PostgreSQL."
    },
    {
      title: "Project Lead",
      company: "Senexxel Corporation Private Limited",
      period: "Dec 2025 - Apr 2026",
      description: "Owned the KPI Module, defining, designing, and implementing key performance indicators. Translated National Education Policy (NEP) objectives into measurable dashboard KPIs. Coordinated with multiple education departments for data collection and approvals."
    },
    {
      title: "Full Stack Web and Mobile Developer",
      company: "Self Employed",
      period: "July 2024 - November 2025",
      description: "Built RAG-based chatbots and MCP-like systems using n8n, Pinecone, and OpenAI APIs. Built an NLP-powered resume evaluation tool. Designed and delivered a web and mobile app for restaurant operations with QR-based digital menu and Google Reviews integration."
    },
    {
      title: "Data Analytics Engineer",
      company: "Providence Global Center LLP",
      period: "Sept 2022 - June 2024",
      description: "Engineered end-to-end systems with React.js, Node.js, PostgreSQL, and Snowflake. Automated 13-month rolling data collection of Power BI metrics using Power Automate and PySpark. Led the development of a React.js-based PWA, improving client-side performance by 25%."
    },
    {
      title: "Software Developer Intern",
      company: "Assetmonk Private Properties LTD",
      period: "June 2022 - July 2022",
      description: "Developed key application screens and implemented state management using Redux. Integrated React Native's navigation stack. Contributed to a React Native project for caregiver session management."
    }
  ]

  const experienceRows = await db.orm.public.Experience.select("title", "company", "period").all()
  const experienceKeys = new Set(experienceRows.map(({ title, company, period }) => recordKey(title, company, period)))
  for (const exp of experiences) {
    const key = recordKey(exp.title, exp.company, exp.period)
    if (experienceKeys.has(key)) continue
    await db.orm.public.Experience.create(exp)
    experienceKeys.add(key)
  }

  // 4. Create Skills
  const skills = [
    // Programming Languages
    { name: "JavaScript", level: 90, categories: ["Languages"] },
    { name: "TypeScript", level: 85, categories: ["Languages"] },
    { name: "Python", level: 80, categories: ["Languages"] },
    // Web Development
    { name: "React JS", level: 95, categories: ["Frontend"] },
    { name: "Next JS", level: 90, categories: ["Frontend"] },
    { name: "Tailwind CSS", level: 95, categories: ["Frontend"] },
    { name: "Node JS", level: 85, categories: ["Backend"] },
    { name: "ElysiaJS", level: 80, categories: ["Backend"] },
    { name: "GraphQL", level: 75, categories: ["Backend"] },
    { name: "React Native", level: 80, categories: ["Mobile"] },
    // Databases
    { name: "PostgreSQL", level: 85, categories: ["Database"] },
    { name: "Snowflake", level: 75, categories: ["Database"] },
    { name: "MongoDB", level: 80, categories: ["Database"] },
    // AI & ML
    { name: "OpenAI API", level: 90, categories: ["AI/ML"] },
    { name: "LangChain", level: 75, categories: ["AI/ML"] },
    { name: "Pinecone", level: 80, categories: ["AI/ML"] },
    { name: "RAG Architecture", level: 85, categories: ["AI/ML"] },
    // Tools & Cloud
    { name: "Docker", level: 70, categories: ["DevOps"] },
    { name: "AWS", level: 75, categories: ["Cloud"] },
    { name: "Vercel", level: 90, categories: ["Cloud"] },
    { name: "n8n", level: 85, categories: ["Tools"] },
  ]

  const skillRows = await db.orm.public.Skill.select("name").all()
  const skillKeys = new Set(skillRows.map(({ name }) => recordKey(normalizeSkill(name))))
  for (const skill of skills) {
    const name = normalizeSkill(skill.name)
    const key = recordKey(name)
    if (skillKeys.has(key)) continue
    await db.orm.public.Skill.create({ ...skill, name })
    skillKeys.add(key)
  }

  // 5. Create Projects
  const projects = [
    {
      title: "NLP Resume Evaluation Tool",
      slug: "nlp-resume-tool",
      description: "An NLP-powered resume evaluation tool using OpenAI and custom scoring logic. Automated the end-to-end process with n8n for smart, scalable resume parsing.",
      techStack: ["OpenAI", "n8n", "Node.js", "React"],
      githubUrls: ["https://github.com/CVSCharan"],
      demoUrl: "https://portfolio-v5.vercel.app",
      imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
      order: 1
    },
    {
      title: "AI RAG Chatbot System",
      slug: "ai-rag-chatbot",
      description: "Architected MCP-like systems and RAG-based chatbots to streamline evaluation and support workflows, delivering real-time intelligent responses.",
      techStack: ["LangChain", "Pinecone", "Python", "Next.js"],
      githubUrls: ["https://github.com/CVSCharan"],
      demoUrl: "https://portfolio-v5.vercel.app",
      imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
      order: 2
    },
    {
      title: "QR Digital Menu & Management App",
      slug: "qr-digital-menu",
      description: "Designed and delivered a web and mobile app for restaurant operations with features like a QR-based digital menu, Google Reviews integration, and real-time control.",
      techStack: ["React Native", "Express.js", "MongoDB", "AWS"],
      githubUrls: ["https://github.com/CVSCharan"],
      demoUrl: "https://portfolio-v5.vercel.app",
      imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800",
      order: 3
    },
    {
      title: "URL Shortener Monolith",
      slug: "url-shortener-monolith",
      description: "A 100% Python monolithic web application using Server-Side Rendering (SSR) with Jinja2 and HTMX.",
      fullDescription: "Modern web applications often default to complex SPAs, even for simple utility tools. This project explores the power of Server-Side Rendering (SSR) combined with HTMX for interactivity, resulting in a hyper-fast, easily maintainable URL shortener without writing any frontend JavaScript. It features robust backend validation, database modeling, and serverless deployment.",
      techStack: ["FastAPI", "Python", "HTMX", "PostgreSQL", "Tailwind CSS"],
      highlights: [
        "Custom Aliases: Users can define their own URL endings (e.g., /my-promo)",
        "Password Protection: Secure destination links with a hashed password",
        "Expiration Dates: Links automatically expire after a set time",
        "Inline QR Modals: Each link gets a dynamically generated QR code available via an HTMX modal",
        "Rate Limiting: IP-based rate limiting to prevent abuse"
      ],
      githubUrls: ["https://github.com/CVSCharan/py-url-shortener-monolith"],
      demoUrl: "https://url-shortener.charan-cvs.dev/",
      imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
      category: "Full Stack",
      isActive: true,
      isFeatured: true,
      order: 4
    }
  ]

  const projectRows = await db.orm.public.Project.select("slug").all()
  const slugs = new Set(projectRows.map(({ slug }) => slug))
  for (const project of projects) {
    if (slugs.has(project.slug)) continue
    await db.orm.public.Project.create(project)
    slugs.add(project.slug)
  }
  console.log("Created projects")

}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
