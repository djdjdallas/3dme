import "./globals.css";

export const metadata = {
  title: "3DMe — 3D Character Embedding System",
  description: "Reusable 3D animated character components powered by Spline and Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
