import "./globals.css";

export const metadata = {
  title: "Nexus Cyber City | 3D Portfolio",
  description: "A cinematic 3D experience built with modern WebGL and Next.js.",
  keywords: ["3D", "Portfolio", "WebGL", "Next.js", "Three.js", "React Three Fiber", "Cyberpunk"],
  openGraph: {
    title: "Nexus Cyber City | 3D Portfolio",
    description: "A cinematic 3D experience built with modern WebGL and Next.js.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <noscript>
          <div style={{ padding: '2rem', background: '#050510', color: '#fff', height: '100vh' }}>
            <h1>Nexus Cyber City | 3D Portfolio</h1>
            <p>Experience the next generation of autonomous mobility in a cyberpunk world. (JavaScript is required for the interactive 3D WebGL experience).</p>
            <ul>
              <li>Neon Streets - Navigate through procedural city blocks.</li>
              <li>Project Aero - Fully autonomous, zero emissions cinematic car design.</li>
              <li>The Core Device - Your portal to the mobile media channel.</li>
            </ul>
          </div>
        </noscript>
        {children}
      </body>
    </html>
  );
}
