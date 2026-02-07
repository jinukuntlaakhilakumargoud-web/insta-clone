import React from 'react';
import { Home, Search, Compass, MessageCircle, Heart, PlusSquare, Menu, Clapperboard } from 'lucide-react';
import { CURRENT_USER } from '../constants';

interface SidebarProps {
  onCreateClick: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onCreateClick }) => {
  const NavItem = ({ icon: Icon, label, active = false, onClick }: { icon: any, label: string, active?: boolean, onClick?: () => void }) => (
    <button 
        onClick={onClick}
        className={`flex items-center gap-4 p-3 rounded-lg w-full transition-all group hover:bg-[#1A1A1A] ${active ? 'font-bold' : ''}`}
    >
      <Icon size={28} className={`transition-transform group-hover:scale-105 ${active ? 'stroke-[2.5px]' : 'stroke-2'}`} />
      <span className="hidden xl:block text-md">{label}</span>
    </button>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:flex flex-col fixed left-0 top-0 h-screen w-[72px] xl:w-[245px] bg-black border-r border-gray-800 px-3 py-8 z-40">
        {/* Logo */}
        <div className="px-3 mb-8 xl:mb-10">
            <h1 className="hidden xl:block font-serif text-2xl italic tracking-wider">InstaGen</h1>
            <div className="xl:hidden flex justify-center">
                 <svg aria-label="Instagram" className="" fill="white" height="24" role="img" viewBox="0 0 24 24" width="24"><title>Instagram</title><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path></svg>
            </div>
        </div>

        {/* Nav Items */}
        <div className="flex flex-col gap-2 flex-1">
          <NavItem icon={Home} label="Home" active />
          <NavItem icon={Search} label="Search" />
          <NavItem icon={Compass} label="Explore" />
          <NavItem icon={Clapperboard} label="Reels" />
          <NavItem icon={MessageCircle} label="Messages" />
          <NavItem icon={Heart} label="Notifications" />
          <NavItem icon={PlusSquare} label="Create" onClick={onCreateClick} />
          <div className="mt-auto"></div>
          <button className="flex items-center gap-4 p-3 rounded-lg w-full hover:bg-[#1A1A1A] transition-all group">
             <img src={CURRENT_USER.avatar} alt="profile" className="w-7 h-7 rounded-full border border-gray-600" />
             <span className="hidden xl:block font-bold text-md">Profile</span>
          </button>
        </div>

        <div className="mt-4">
             <NavItem icon={Menu} label="More" />
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-12 bg-black border-t border-gray-800 flex justify-around items-center px-4 z-40">
        <Home size={26} className="text-white" />
        <Compass size={26} className="text-white" />
        <PlusSquare size={26} className="text-white cursor-pointer" onClick={onCreateClick} />
        <Clapperboard size={26} className="text-white" />
        <img src={CURRENT_USER.avatar} alt="profile" className="w-7 h-7 rounded-full border border-gray-600" />
      </div>
    </>
  );
};
