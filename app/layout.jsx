import "./globals.css";

export const metadata = {
  title: "AI Apple — Personal AI hardware studio",
  description:
    "AI Apple builds intimate AI hardware — glasses, pendants, earbuds, and form factors yet to be invented. Quiet tools that work with you, not at you.",
  openGraph: {
    title: "AI Apple — Personal AI hardware studio",
    description:
      "Worn, not held. A studio for personal AI hardware, from first sketch to ten thousand units.",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a1f18",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
