// app/components/ui/IconCloudDemo.jsx
import IconCloud from "@/app/components/ui/icon-cloud";

const slugs = [
  // "typescript",
  "javascript",
  // "dart",
  // "java",
  "react",
  // "flutter",
  // "android",
  "html5",
  "css3",
  // "nodedotjs",
  // "express",
  // "nextdotjs",
  // "prisma",
  // "amazonaws",
  // "postgresql",
  "firebase",
  // "nginx",
  // "vercel",
  // "testinglibrary",
  // "jest",
  // "cypress",
  // "docker",
  "git",
  // "jira",
  "github",
  // "gitlab",
  // "visualstudiocode",
  // "androidstudio",
  // "sonarqube",
  // "figma",
  "tailwindcss",
  "graphql",
  "wordpress",
  "postman",
  "bootstrap",
  "redux",
  "netlify",
];

export function IconCloudDemo() {
  return (
    <div className="relative flex h-full w-full max-w-full min-h-screen mx-10 items-center justify-center overflow-hidden rounded-lg">
      <IconCloud iconSlugs={slugs} />
    </div>
  );
}