// app/components/ui/IconCloudDemo.jsx
import IconCloud from "@/app/components/ui/icon-cloud";

const slugs = [
  "typescript",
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
  // "prisma",
  // "amazonaws",
  // "postgresql",
  "firebase",
  // "nginx",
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
  "google",
  "mongodb",
  "mongoose",
  // "nextdotjs",
 // "vercel",
];

export function IconCloudDemo() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg bg-background mt-8">
      <IconCloud iconSlugs={slugs} />
    </div>
  );
}
