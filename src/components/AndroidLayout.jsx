import { Link, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

export default function AndroidLayout() {
  const location = useLocation();

  // Animation variants for tab transitions
  const pageVariants = {
    initial: { opacity: 0, y: 10, scale: 0.98 },
    in: { opacity: 1, y: 0, scale: 1 },
    out: { opacity: 0, y: -10, scale: 0.98 }
  };

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.3
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background font-body-md pt-16 pb-[72px] md:pb-0 md:pt-20 relative overflow-hidden">
      
      {/* Shadow BG Logo behind everything */}
      <div 
        className="fixed inset-0 z-[40] pointer-events-none opacity-[0.15]"
        style={{
          backgroundImage: "url('/shi_logo.jpeg')",
          backgroundSize: '60%',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          mixBlendMode: 'multiply'
        }}
      />

      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm border-b border-teal-500/10">
        <div className="flex items-center gap-3">
          {/* Menu only on laptops/desktops */}
          <button className="hidden md:flex text-primary hover:bg-teal-50 transition-colors p-2 rounded-full items-center justify-center">
            <span className="material-symbols-outlined fill">menu</span>
          </button>
          
          {/* Better Company Name Style with Different Font */}
          <span 
            className="text-3xl bg-gradient-to-r from-[#8cc63f] to-[#0092c8] bg-clip-text text-transparent drop-shadow-sm font-normal pb-1"
            style={{ fontFamily: "'Pacifico', cursive" }}
          >
            Shi Cleaning
          </span>
        </div>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6 items-center">
          <Link to="/" className="font-label-bold text-label-bold text-teal-600 dark:text-teal-300">Home</Link>
          <Link to="/catalog" className="font-label-bold text-label-bold text-slate-400 hover:text-teal-600 transition-colors">Catalog</Link>
        </nav>
        
        <Link to="/profile" className="w-9 h-9 rounded-full bg-surface-variant overflow-hidden border-2 border-[#8cc63f] flex-shrink-0 shadow-sm block hover:scale-105 transition-transform cursor-pointer">
          <img alt="User profile avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVsfz0gGfhYgKkjLdKetAn7H2_OA4abHdHzjARo1MZp3nR1N9kJMrNX36jsoCfbD8h_DQ_sFKq2UiEWFRJa0J3CD8UUbIUVZds6CRCXQvz2PFFNyUNCDNS9m1dFwTxxf5wRKXVOSDjSVDuFsQGieBpJFOMeoFohH2Q_d3XNycpKM39EscAVBh-YcvtQC6BuntQAy-So2YzvCHQjhsUEVFqgCwT4bqU40Uyc21b2Dean5-XtmcYQwvnK-s081f-wWC8x_yA5bTHuZc" />
        </Link>
      </header>

      {/* Main Content Canvas with Framer Motion Transition */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-gutter py-margin relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="w-full h-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-2 py-3 mb-safe bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl shadow-[0_-10px_30px_rgba(0,146,200,0.1)] rounded-t-3xl border-t border-white/40 md:hidden">
        
        <Link to="/" className={`flex flex-col items-center justify-center transition-all duration-300 group ${location.pathname === '/' ? 'text-[#0092c8] bg-blue-50 rounded-2xl px-5 py-2 scale-105 shadow-inner' : 'text-slate-400 hover:text-[#8cc63f]'}`}>
          <span className={`material-symbols-outlined mb-1 transition-transform ${location.pathname !== '/' && 'group-hover:scale-110 group-hover:-translate-y-1'}`} style={location.pathname === '/' ? {fontVariationSettings: "'FILL' 1"} : {}}>home_app_logo</span>
          <span className={`font-['Plus_Jakarta_Sans'] text-[10px] font-black uppercase tracking-widest ${location.pathname === '/' ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>Home</span>
        </Link>
        
        <Link to="/catalog" className={`flex flex-col items-center justify-center transition-all duration-300 group ${location.pathname.includes('/catalog') ? 'text-[#0092c8] bg-blue-50 rounded-2xl px-5 py-2 scale-105 shadow-inner' : 'text-slate-400 hover:text-[#8cc63f]'}`}>
          <span className={`material-symbols-outlined mb-1 transition-transform ${!location.pathname.includes('/catalog') && 'group-hover:scale-110 group-hover:-translate-y-1'}`} style={location.pathname.includes('/catalog') ? {fontVariationSettings: "'FILL' 1"} : {}}>grid_view</span>
          <span className={`font-['Plus_Jakarta_Sans'] text-[10px] font-black uppercase tracking-widest ${location.pathname.includes('/catalog') ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>Catalog</span>
        </Link>

        <Link to="/contact" className={`flex flex-col items-center justify-center transition-all duration-300 group ${location.pathname === '/contact' ? 'text-[#0092c8] bg-blue-50 rounded-2xl px-5 py-2 scale-105 shadow-inner' : 'text-slate-400 hover:text-[#8cc63f]'}`}>
          <span className={`material-symbols-outlined mb-1 transition-transform ${location.pathname !== '/contact' && 'group-hover:scale-110 group-hover:-translate-y-1'}`} style={location.pathname === '/contact' ? {fontVariationSettings: "'FILL' 1"} : {}}>support_agent</span>
          <span className={`font-['Plus_Jakarta_Sans'] text-[10px] font-black uppercase tracking-widest ${location.pathname === '/contact' ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>Contact</span>
        </Link>
        
        <Link to="/profile" className={`flex flex-col items-center justify-center transition-all duration-300 group ${location.pathname === '/profile' ? 'text-[#0092c8] bg-blue-50 rounded-2xl px-5 py-2 scale-105 shadow-inner' : 'text-slate-400 hover:text-[#8cc63f]'}`}>
          <span className={`material-symbols-outlined mb-1 transition-transform ${location.pathname !== '/profile' && 'group-hover:scale-110 group-hover:-translate-y-1'}`} style={location.pathname === '/profile' ? {fontVariationSettings: "'FILL' 1"} : {}}>person</span>
          <span className={`font-['Plus_Jakarta_Sans'] text-[10px] font-black uppercase tracking-widest ${location.pathname === '/profile' ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>Profile</span>
        </Link>

      </nav>

    </div>
  );
}
