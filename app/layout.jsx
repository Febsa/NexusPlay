import "./globals.css";
import Sidebar from "../components/layout/Sidebar";
import RightSidebar from "../components/layout/RightSidebar";

export const metadata = {
  title: "NexusPlay - Ultimate Streaming Experience",
  description: "Connect, watch, and enjoy movies together.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#0B0F19] text-white h-screen overflow-hidden flex font-['Outfit'] antialiased">
        
        {/* Sidebar Kiri: Sembunyi di HP, muncul di tablet/PC (md) */}
        <div className="hidden md:block">
          <Sidebar />
        </div>
        
        {/* Konten Utama: Lebar penuh, margin otomatis menyesuaikan sidebar jika ada */}
        <main className="flex-1 h-full overflow-y-auto no-scrollbar w-full md:ml-64 xl:mr-20 pb-24 md:pb-0">
          {children}
        </main>

        {/* Sidebar Kanan (Teman): Sembunyi di HP/Tablet, muncul di PC besar (xl) */}
        <div className="hidden xl:block">
          <RightSidebar />
        </div>

      </body>
    </html>
  );
}