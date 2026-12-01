import "./globals.css";

export const metadata = {
  title: "EXIF Lens",
  description: "Inspect, understand, and clean file metadata.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="shell" style={{ padding: "12px 0", color: "var(--muted)", fontSize: 11, letterSpacing: ".06em", textAlign: "center" }}><strong style={{ color: "var(--accent)", fontWeight: 700 }}>NeXuS Techworks</strong> | An AeroVista Division</div>
        {children}
        <div className="shell" style={{ padding: "12px 0", color: "var(--muted)", fontSize: 11, letterSpacing: ".06em", textAlign: "center" }}><strong style={{ color: "var(--accent)", fontWeight: 700 }}>NeXuS Techworks</strong> | An AeroVista Division</div>
      </body>
    </html>
  );
}
