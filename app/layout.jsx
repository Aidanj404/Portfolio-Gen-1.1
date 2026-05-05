import { SpeedInsights } from "@vercel/speed-insights/next";
import "./style.css";

export const metadata = {
  title: 'Aidan — Developer & Security Enthusiast',
  description: "Portfolio of Aidan — full-stack developer, ethical hacking student, and creative coder.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <SpeedInsights />
        {children}
      </body>
    </html>
  );
}
