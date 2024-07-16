// app/layout.jsx
import "./globals.css";
import ClientLayout from "./clientLayout";

export const metadata = {
  title: "NexPress",
  description: "Decoupled Architecture: Next.JS with Headless CMS (WordPress)",
};

export default function RootLayout({ children, session }) {
  return (
    <html lang="en">
      <body>
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}