import Sidebar from "../../components/layout/Sidebar";
import RightSidebar from "../../components/layout/RightSidebar";

export default function MainLayout({ children }) {
  return (
    <div className="flex h-screen w-full overflow-hidden">
      {/* Sidebar Kiri */}
      <div className="hidden md:block">
        <Sidebar />
      </div>
      
      {/* Konten Utama */}
      <main className="flex-1 h-full overflow-y-auto no-scrollbar w-full md:ml-64 xl:mr-20 pb-24 md:pb-0 px-6 md:px-10">
        {children}
      </main>

      {/* Sidebar Kanan */}
      <div className="hidden xl:block">
        <RightSidebar />
      </div>
    </div>
  );
}