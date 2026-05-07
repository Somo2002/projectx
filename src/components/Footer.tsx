import { Youtube, Instagram, Twitter, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="px-10 py-8 border-t border-white/5 bg-brand-bg relative z-10 flex flex-col md:flex-row justify-between items-center text-[10px] font-medium text-gray-500 gap-6">
      <div className="flex items-center gap-4">
        <span className="uppercase tracking-widest text-[#9CA3AF]">© 2024 PROJECT X TRANSFORMATION. ALL RIGHTS RESERVED.</span>
      </div>
      <div className="flex space-x-8">
        <a href="#" className="hover:text-white transition-colors uppercase tracking-widest">Instagram</a>
        <a href="#" className="hover:text-white transition-colors uppercase tracking-widest">Youtube</a>
        <a href="#" className="hover:text-white transition-colors uppercase tracking-widest">Telegram</a>
        <a href="#" className="hover:text-brand-accent transition-colors uppercase tracking-widest">Privacy Policy</a>
      </div>
      <div className="flex items-center space-x-2">
        <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
        <span className="uppercase tracking-widest">1,240 USERS ACTIVE NOW</span>
      </div>
    </footer>
  );
}
