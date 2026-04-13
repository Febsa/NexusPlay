import Topbar from "../../../components/layout/Topbar";
import HeroBanner from "../../../components/movie/HeroBanner";
import MovieRow from "../../../components/movie/MovieRow";
import { mockData } from "../../../lib/mockData";

export default function Home() {
  return (
    <div className="w-full max-w-[1400px] mx-auto py-4">
      {/* 1. Header (Sudah dipisah ke komponen & diperpanjang lebarnya) */}
      <Topbar />

      {/* 2. Banner Utama */}
      <HeroBanner />

      {/* 3. Baris Film (Reusable Component) */}
      <MovieRow title="Active Parties" data={mockData.parties} type="party" />
      <MovieRow title="Continue Watching" data={mockData.continueWatching} type="movie" />
    </div>
  );
}