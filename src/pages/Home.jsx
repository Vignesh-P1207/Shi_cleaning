import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      {/* Background Watermark Logo */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-display-lg text-surface-variant/30 z-[-1] pointer-events-none select-none tracking-tighter mix-blend-multiply opacity-50 drop-shadow-md">
        SHI
      </div>

      {/* Hero Section Layered Layout */}
      <section className="relative pt-margin lg:pt-xl mb-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter relative z-10">
          
          {/* Main Typography Area */}
          <div className="lg:col-span-8 pr-0 lg:pr-gutter z-20">
            <h1 className="font-display-lg text-[48px] leading-[1.1] text-on-surface mb-sm">
              Hyper-Clean <br/>
              <span className="text-primary-container italic font-light tracking-tight">Chennai Solutions</span>
            </h1>
            <p className="font-body-lg text-[18px] text-on-surface-variant max-w-2xl mb-margin">
              Engineered for professional services and modern households. High-performance, sustainable cleaning products with clinical efficacy.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/catalog" className="bg-secondary-fixed text-on-secondary-fixed px-8 py-4 rounded-full font-label-bold text-[14px] hover:bg-secondary-fixed-dim transition-colors shadow-sm flex items-center gap-2">
                Explore Our Range
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
              <Link to="/contact" className="border-2 border-primary-container text-primary-container px-8 py-4 rounded-full font-label-bold text-[14px] hover:bg-tertiary-fixed transition-colors flex items-center gap-2">
                Bulk Inquiry
              </Link>
            </div>
          </div>

          {/* Floating Contact Card */}
          <div className="lg:col-span-4 mt-margin lg:mt-0 lg:absolute lg:top-0 lg:right-0 lg:w-[400px] z-30">
            <div className="bg-surface-bright rounded-xl p-6 shadow-[0_8px_30px_rgba(0,105,92,0.1)] border border-outline-variant/30 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-tertiary-container to-secondary-container"></div>
              <h3 className="font-headline-md text-[20px] text-on-surface mb-2 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary-container">support_agent</span>
                Direct Contact
              </h3>
              <p className="font-body-md text-[14px] text-on-surface-variant mb-6">Immediate assistance for professional bulk orders in Chennai.</p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-surface rounded-lg border border-outline-variant focus-within:border-tertiary-container transition-colors">
                  <span className="material-symbols-outlined text-outline">call</span>
                  <input className="bg-transparent border-none focus:ring-0 w-full font-label-bold text-[14px] p-0 text-on-surface" disabled placeholder="+91 98765 43210" type="text" />
                </div>
                <div className="flex items-center gap-3 p-3 bg-surface rounded-lg border border-outline-variant focus-within:border-tertiary-container transition-colors">
                  <span className="material-symbols-outlined text-outline">mail</span>
                  <input className="bg-transparent border-none focus:ring-0 w-full font-label-bold text-[14px] p-0 text-on-surface" disabled placeholder="sales@shicleaning.in" type="text" />
                </div>
                <Link to="/contact" className="block text-center w-full bg-primary-container text-on-primary-container py-3 rounded-lg font-label-bold text-[14px] hover:bg-surface-tint transition-colors mt-2">
                  Request Quote
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="mt-8 lg:mt-[-100px] relative z-0 w-full h-[300px] lg:h-[600px] rounded-xl overflow-hidden shadow-sm border border-outline-variant/20">
          <img src="/Product_pics/Shi cleaning/IMG-20260502-WA0029.jpg" alt="AeroClea Pro" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
        </div>
      </section>

      {/* Bento Grid */}
      <section className="mb-xl">
        <h2 className="font-headline-lg text-[32px] text-on-surface mb-8 text-center">Core Solutions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
          
          <Link to="/catalog" className="md:col-span-2 bg-surface-container-low rounded-xl p-6 relative overflow-hidden group shadow-sm border border-outline-variant/20 hover:border-tertiary-container/50 transition-colors block">
            <img src="/Product_pics/Shi cleaning/IMG-20260502-WA0098.jpg" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity mix-blend-luminosity" alt="Industrial" />
            <div className="absolute inset-0 bg-gradient-to-r from-surface-bright/90 to-transparent"></div>
            <div className="relative z-10 h-full flex flex-col justify-center">
              <span className="inline-block px-3 py-1 bg-secondary-fixed/50 text-on-secondary-fixed rounded-full font-label-sm text-[12px] w-max mb-4 backdrop-blur-sm">Industrial Strength</span>
              <h3 className="font-headline-md text-[24px] text-on-surface mb-2">Professional Grade</h3>
              <p className="font-body-md text-[16px] text-on-surface-variant max-w-sm mb-4">Bulk supplies formulated for heavy-duty commercial environments.</p>
              <span className="font-label-bold text-[14px] text-primary-container flex items-center gap-1 hover:text-surface-tint">
                View Bulk Catalog <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </span>
            </div>
          </Link>

          <Link to="/catalog" className="bg-tertiary-fixed rounded-xl p-6 relative overflow-hidden shadow-sm border border-outline-variant/20 flex flex-col justify-between block">
            <div>
              <span className="material-symbols-outlined text-tertiary text-[40px] mb-4">eco</span>
              <h3 className="font-headline-md text-[24px] text-on-tertiary-fixed mb-2">Eco-Friendly</h3>
              <p className="font-body-md text-[16px] text-on-tertiary-fixed-variant">Sustainable formulas safe for home and environment.</p>
            </div>
            <span className="self-start px-4 py-2 bg-surface text-primary-container rounded-lg font-label-bold text-[14px] shadow-sm hover:bg-surface-bright transition-colors">
                Learn More
            </span>
          </Link>

        </div>
      </section>
    </>
  );
}
