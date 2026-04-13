import "./globals.css";

export const metadata = {
  title: "NexusPlay | Premium Social Streaming",
  description: "Connect, watch, and enjoy movies together in a Cyber-Modern experience.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#0B0F19] text-white h-screen overflow-hidden flex font-sans antialiased selection:bg-cyan-500/30">
        {/* Tidak ada Sidebar di sini, biarkan children (konten) mengambil alih layar penuh */}
        {children}
      </body>
    </html>
  );
}