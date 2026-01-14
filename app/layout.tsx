import "./globals.css";

export const metadata = {
  title: "Learn Next.js Dashboard",
  description: "Dashboard tutorial through Chapter 5",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
