import { motion } from 'framer-motion';

export default function Profile() {
  return (
    <div className="animate-fade-in relative z-10 max-w-2xl mx-auto">
      {/* Profile Header */}
      <div className="flex flex-col items-center justify-center py-8 mb-8">
        <div className="relative">
          <div className="w-32 h-32 rounded-full bg-surface-variant overflow-hidden border-4 border-[#8cc63f] shadow-lg">
            <img 
              alt="User profile avatar" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVsfz0gGfhYgKkjLdKetAn7H2_OA4abHdHzjARo1MZp3nR1N9kJMrNX36jsoCfbD8h_DQ_sFKq2UiEWFRJa0J3CD8UUbIUVZds6CRCXQvz2PFFNyUNCDNS9m1dFwTxxf5wRKXVOSDjSVDuFsQGieBpJFOMeoFohH2Q_d3XNycpKM39EscAVBh-YcvtQC6BuntQAy-So2YzvCHQjhsUEVFqgCwT4bqU40Uyc21b2Dean5-XtmcYQwvnK-s081f-wWC8x_yA5bTHuZc" 
            />
          </div>
          <button className="absolute bottom-0 right-0 w-10 h-10 bg-primary text-on-primary rounded-full flex items-center justify-center shadow-md hover:bg-teal-700 transition-colors">
            <span className="material-symbols-outlined text-[20px]">edit</span>
          </button>
        </div>
        
        <h1 className="mt-4 font-headline-md text-[28px] text-on-surface">Vignesh</h1>
        <p className="font-body-md text-on-surface-variant">Admin Account</p>
      </div>

      {/* Account Details */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-3xl p-6 shadow-sm border border-outline-variant/30 mb-6">
        <h2 className="font-label-bold text-primary mb-4 text-[14px] uppercase tracking-wider">Account Details</h2>
        
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">mail</span>
            </div>
            <div className="flex-grow">
              <p className="font-label-sm text-on-surface-variant">Email</p>
              <p className="font-body-md text-on-surface font-medium">vignesh@shicleaning.in</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">phone</span>
            </div>
            <div className="flex-grow">
              <p className="font-label-sm text-on-surface-variant">Phone</p>
              <p className="font-body-md text-on-surface font-medium">+91 98765 43210</p>
            </div>
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-3xl p-6 shadow-sm border border-outline-variant/30">
        <h2 className="font-label-bold text-primary mb-4 text-[14px] uppercase tracking-wider">Settings & Preferences</h2>
        
        <div className="space-y-2">
          <button className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-surface-container transition-colors">
            <div className="flex items-center gap-3 text-on-surface">
              <span className="material-symbols-outlined">notifications</span>
              <span className="font-body-md font-medium">Notifications</span>
            </div>
            <span className="material-symbols-outlined text-outline">chevron_right</span>
          </button>
          
          <button className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-surface-container transition-colors">
            <div className="flex items-center gap-3 text-on-surface">
              <span className="material-symbols-outlined">security</span>
              <span className="font-body-md font-medium">Privacy & Security</span>
            </div>
            <span className="material-symbols-outlined text-outline">chevron_right</span>
          </button>
          
          <button className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-red-50 text-error transition-colors mt-4">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined">logout</span>
              <span className="font-body-md font-medium">Log Out</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
