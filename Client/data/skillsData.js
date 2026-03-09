import {
    HiServer,
    HiCode,
    HiDatabase,
    HiCloudUpload,
    HiCube,
    HiAdjustments,
} from "react-icons/hi";

import { FaReact, FaDocker, FaLinux, FaGitAlt } from "react-icons/fa";

import {
    SiDotnet,
    SiNextdotjs,
    SiJavascript,
    SiTailwindcss,
    SiPostgresql,
    SiMicrosoftsqlserver,
    SiGitlab,
    SiKubernetes,
    SiNginx,
    SiPostman,
    SiVisualstudiocode,
    SiVisualstudio,
    SiJira,
} from "react-icons/si";

import {
    TbApi,
    TbDatabase,
    TbHierarchy2,
    TbKey,
    TbDeviceMobile,
    TbPlug,
    TbGauge,
    TbBinaryTree,
    TbLayers,
    TbCube,
    TbBug,
    TbBolt,
} from "react-icons/tb";

export const skillStats = [
    { value: "15+", label: "Technologies" },
    { value: "Backend", label: "Focused Engineer" },
    { value: "20+", label: "REST APIs Built" },
    { value: "CI/CD", label: "& DevOps Experience" },
];

export const skillCategories = [
    {
        category: "Backend Engineering",
        icon: HiServer,
        items: [
            { name: ".NET Core", icon: SiDotnet },
            { name: "ASP.NET Core", icon: SiDotnet },
            { name: "REST APIs", icon: TbApi },
            { name: "Entity Framework Core", icon: TbDatabase },
            { name: "Microservices", icon: TbHierarchy2 },
            { name: "JWT Authentication", icon: TbKey },
        ],
    },
    {
        category: "Frontend Development",
        icon: HiCode,
        items: [
            { name: "React", icon: FaReact },
            { name: "Next.js", icon: SiNextdotjs },
            { name: "JavaScript", icon: SiJavascript },
            { name: "Tailwind CSS", icon: SiTailwindcss },
            { name: "Responsive UI", icon: TbDeviceMobile },
            { name: "API Integration", icon: TbPlug },
        ],
    },
    {
        category: "Databases",
        icon: HiDatabase,
        items: [
            { name: "PostgreSQL", icon: SiPostgresql },
            { name: "SQL Server", icon: SiMicrosoftsqlserver },
            { name: "Database Design", icon: TbDatabase },
            { name: "Query Optimization", icon: TbGauge },
            { name: "Indexing", icon: TbBinaryTree },
        ],
    },
    {
        category: "DevOps & Deployment",
        icon: HiCloudUpload,
        items: [
            { name: "Docker", icon: FaDocker },
            { name: "GitLab CI/CD", icon: SiGitlab },
            { name: "Kubernetes (Learning)", icon: SiKubernetes },
            { name: "Nginx", icon: SiNginx },
            { name: "Linux Deployment", icon: FaLinux },
        ],
    },
    {
        category: "Architecture & Practices",
        icon: HiCube,
        items: [
            { name: "REST API Design", icon: TbApi },
            { name: "Clean Architecture", icon: TbLayers },
            { name: "SOLID Principles", icon: TbCube },
            { name: "System Debugging", icon: TbBug },
            { name: "Code Optimization", icon: TbBolt },
        ],
    },
    {
        category: "Tools & Workflow",
        icon: HiAdjustments,
        items: [
            { name: "Git", icon: FaGitAlt },
            { name: "Postman", icon: SiPostman },
            { name: "VS Code", icon: SiVisualstudiocode },
            { name: "Visual Studio", icon: SiVisualstudio },
            { name: "Agile / Jira", icon: SiJira },
        ],
    },
];

export const exploringItems = [
    { name: "Kubernetes", icon: SiKubernetes },
    { name: "System Design", icon: TbHierarchy2 },
    { name: "AI / ML Basics", icon: TbBolt },
    { name: "High-Performance Backend Architecture", icon: HiServer },
];
