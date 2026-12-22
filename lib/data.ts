import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { LuGraduationCap } from "react-icons/lu";
import PollsImg from "@/public/Polls.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData = [
  {
    title: "Technical Consultant - Backend & Gen Ai",
    location: "LTM, Mumbai",
    description:
      "Building secure REST APIs, Kafka-driven workflows and optimized database operations." + 
       " Integrating GenAI using Spring AI, LLMs, RAG and MCP for intelligent document processing and" +
       "AI-assisted lending, with Jenkins CI/CD and Docker deployments.",
    icon: React.createElement(CgWorkAlt)/*(FaReact)*/,
    date: "Dec 2024 - Present",
  },
   {
    title: "Intern Software Engineer",
    location: "Flocci Technologies Private Ltd.",
    description:
      "Developed Spring Boot APIs and WebSocket-based features for a real-time audience engagement platform. Integrated GenAI-powered content suggestions using LLMs, prompt engineering and MCP servers.",
    icon: React.createElement(CgWorkAlt),
    date: "May 2024 - Nov 2024",
  },
    {
    title: "Master of Computer Applications",
    location: "Bangalore, India",
    description:
      "Focused on software development, programming fundamentals and database technologies.",
    icon: React.createElement(LuGraduationCap),
    date: "2022 - 2024",
  }, 
] as const;

export const projectsData = [
  {
    title: "FLocci Pulse",
    description:
      "Developed a full-stack audience engagement platform with real-time vote synchronization to deliver live polling and analytics",
    tags: ["React.js", "SpringBoot", "Spring MVC", "WebSocket" ,  "MongoDB", "JWT" , "Docker"],
    imageUrl: PollsImg,
  },
  /*{
    title: "rmtDev",
    description:
      "Job board for remote developer jobs. I was the front-end developer. It has features like filtering, sorting and pagination.",
    tags: ["React", "TypeScript", "Next.js", "Tailwind", "Redux"],
    imageUrl: rmtdevImg,
  },
  {
    title: "Word Analytics",
    description:
      "A public web app for quick analytics on text. It shows word count, character count and social media post limits.",
    tags: ["React", "Next.js", "SQL", "Tailwind", "Framer"],
    imageUrl: wordanalyticsImg,
  }, */
] as const;


export const skillsData = [
  {
    category: "Backend & Databases",
    description: "Building secure, scalable backend systems",
    skills: [
      "Spring Boot",
      "Spring MVC",
      "Spring Security",
      "Spring AI",
      "Spring Data JPA",
      "Hibernate",
      "JWT",
      "REST APIs",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Kafka",
    ],
  },
  {
    category: "AI & Generative AI",
    description: "Integrating LLMs and intelligent workflows",
    skills: [
      "LLM Integration",
      "RAG",
      "LangChain",
      "LangGraph",
      "MCP",
      "Amazon Bedrock",
      "Amazon Textract",
      "Embeddings",
      "pgvector",
      "Agentic AI",
    ],
  },
  {
    category: "Frontend",
    description: "Building interactive user interfaces",
    skills: ["React.js", "Redux"],
  },
  {
    category: "Languages",
    description: "Programming languages",
    skills: ["Java", "JavaScript", "Python"],
  },
  {
    category: "Tools & Testing",
    description: "Development, deployment and testing",
    skills: [
      "Git",
      "Postman",
      "Docker",
      "Jenkins",
      "JUnit",
      "Mockito",
      "Agile (Jira)",
    ],
  },
];

