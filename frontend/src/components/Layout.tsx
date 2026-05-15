import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col relative text-white font-sans">
      {/* Animated Background */}
      <div className="bg-animated">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <Navbar />
      
      <main className="flex-grow w-full z-10 flex flex-col">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
