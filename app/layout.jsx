import "./globals.css";
import Sidebar from "../components/layout/Sidebar";
import RightSidebar from "../components/layout/RightSidebar";

export const metadata = {
  title: "NexusPlay | Premium Social Streaming",
  description: "Connect, watch, and enjoy movies together in a Cyber-Modern experience.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#0B0F19] text-white h-screen overflow-hidden flex font-sans antialiased selection:bg-cyan-500/30">
        
        {/* Sidebar Kiri (Sembunyi di HP) */}
        <div className="hidden md:block">
          <Sidebar />
        </div>
        
        {/* Konten Utama (Lebar dinamis, area yang bisa di-scroll tanpa garis) */}
        <main className="flex-1 h-full overflow-y-auto no-scrollbar w-full md:ml-64 xl:mr-20 pb-24 md:pb-0 px-6 md:px-10">
          {children}
        </main>

        {/* Sidebar Kanan (Sembunyi di HP/Tablet) */}
        <div className="hidden xl:block">
          <RightSidebar />
        </div>

      </body>
    </html>
  );
}