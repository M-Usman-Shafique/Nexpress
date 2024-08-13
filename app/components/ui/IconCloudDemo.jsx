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
  // "nextdotjs",
];

export function IconCloudDemo() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg bg-background mx-20 mt-8 ">
      <IconCloud iconSlugs={slugs} />
    </div>
  );
}