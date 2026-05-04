export default function Contact() {
  return (
    <div className="animate-fade-in relative z-10">
      <div className="text-center mb-12">
        <h1 className="font-display-lg text-[40px] text-primary-container mb-4">Contact & Inquiry</h1>
        <p className="font-body-md text-[16px] text-on-surface-variant max-w-lg mx-auto">Get in touch for bulk orders, custom requirements, or expert advice.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        <div className="md:col-span-5 bg-surface-container-low p-8 rounded-2xl shadow-sm border border-outline-variant/20">
          <h2 className="font-headline-md text-[24px] text-primary-container mb-8">Get in Touch</h2>
          
          <div className="flex gap-4 mb-8">
            <div className="w-12 h-12 bg-tertiary-container/20 text-primary flex items-center justify-center rounded-full shrink-0">
              <span className="material-symbols-outlined">call</span>
            </div>
            <div>
              <h4 className="font-label-sm text-[12px] uppercase text-outline mb-1">Phone</h4>
              <p className="font-body-md text-[16px] text-on-surface">+91 98765 43210</p>
            </div>
          </div>
          
          <div className="flex gap-4 mb-8">
            <div className="w-12 h-12 bg-tertiary-container/20 text-primary flex items-center justify-center rounded-full shrink-0">
              <span className="material-symbols-outlined">mail</span>
            </div>
            <div>
              <h4 className="font-label-sm text-[12px] uppercase text-outline mb-1">Email</h4>
              <p className="font-body-md text-[16px] text-on-surface">sales@shicleaning.in</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-tertiary-container/20 text-primary flex items-center justify-center rounded-full shrink-0">
              <span className="material-symbols-outlined">location_on</span>
            </div>
            <div>
              <h4 className="font-label-sm text-[12px] uppercase text-outline mb-1">Headquarters</h4>
              <p className="font-body-md text-[16px] text-on-surface">123 Industrial Estate<br/>Chennai, Tamil Nadu 600001</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-7 bg-surface-bright p-8 rounded-2xl shadow-[0px_4px_20px_rgba(0,105,92,0.05)] border border-outline-variant/30">
          <h2 className="font-headline-md text-[24px] mb-8 text-on-surface">Request a Quote</h2>
          
          <form className="space-y-6" onSubmit={e => e.preventDefault()}>
            <div>
              <label className="block font-label-sm text-[12px] uppercase text-on-surface-variant mb-2">Full Name</label>
              <input type="text" className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" placeholder="John Doe" />
            </div>
            <div>
              <label className="block font-label-sm text-[12px] uppercase text-on-surface-variant mb-2">Company</label>
              <input type="text" className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" placeholder="ABC Corp" />
            </div>
            <div>
              <label className="block font-label-sm text-[12px] uppercase text-on-surface-variant mb-2">Email</label>
              <input type="email" className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" placeholder="john@abccorp.com" />
            </div>
            <div>
              <label className="block font-label-sm text-[12px] uppercase text-on-surface-variant mb-2">Requirements</label>
              <textarea rows="4" className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" placeholder="I am interested in ordering..."></textarea>
            </div>
            <button type="submit" className="w-full bg-primary-container text-on-primary-container py-4 rounded-full font-label-bold text-[16px] hover:bg-surface-tint transition-colors shadow-sm mt-4">
              Submit Inquiry
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
