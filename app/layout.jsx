// layout.jsx
import "./globals.css";
import "@fortawesome/fontawesome-svg-core/styles.css";
// import { config } from "@fortawesome/fontawesome-svg-core";
import ClientLayout from "./clientLayout";

export const metadata = {
  title: "NexPress",
  description: "Decoupled Architecture: Next.JS with Headless CMS (WordPress)",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head />
      <link rel="icon" href="/favicon.png" />
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
