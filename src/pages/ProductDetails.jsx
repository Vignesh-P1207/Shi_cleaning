import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { jsPDF } from 'jspdf';

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
        <h1 className="font-headline-md text-[24px] text-on-surface">Product Not Found</h1>
        <Link to="/catalog" className="mt-4 bg-primary text-on-primary px-6 py-2 rounded-full font-label-bold text-[14px]">Back to Catalog</Link>
      </div>
    );
  }

  const handleDownloadPdf = async () => {
    const doc = new jsPDF();
    const logoUrl = '/shi_logo.jpeg';
    
    try {
      const response = await fetch(logoUrl);
      const blob = await response.blob();
      const reader = new FileReader();
      
      reader.onloadend = function() {
        const base64data = reader.result;
        
        // Add transparent background logo
        doc.setGState(new doc.GState({ opacity: 0.08 }));
        doc.addImage(base64data, 'JPEG', 30, 80, 150, 150); 
        
        // Reset opacity for text
        doc.setGState(new doc.GState({ opacity: 1 }));
        
        // Header
        doc.setFontSize(26);
        doc.setTextColor(0, 146, 200); // Blue
        doc.text("SHI CLEANING", 20, 30);
        
        doc.setFontSize(14);
        doc.setTextColor(140, 198, 63); // Green
        doc.text("Product Specification Sheet", 20, 40);
        
        // Line break
        doc.setDrawColor(200, 200, 200);
        doc.line(20, 45, 190, 45);
        
        // Product Info
        doc.setFontSize(22);
        doc.setTextColor(30, 30, 30);
        doc.text(product.name, 20, 60);
        
        doc.setFontSize(12);
        doc.setTextColor(100, 100, 100);
        doc.text(`Category: ${product.category.toUpperCase()}   |   Volume: ${product.volume}`, 20, 70);
        
        doc.setFontSize(14);
        doc.setTextColor(50, 50, 50);
        const splitDesc = doc.splitTextToSize(product.description, 170);
        doc.text(splitDesc, 20, 85);
        
        // Features
        doc.setFontSize(16);
        doc.setTextColor(0, 146, 200);
        doc.text("Key Benefits:", 20, 110);
        
        doc.setFontSize(13);
        doc.setTextColor(50, 50, 50);
        product.features.forEach((feature, index) => {
          doc.text(`•  ${feature}`, 25, 120 + (index * 10));
        });
        
        // Footer
        doc.setFontSize(10);
        doc.setTextColor(150, 150, 150);
        doc.text("© SHI Cleaning. All rights reserved. | sales@shicleaning.in", 20, 280);
        
        doc.save(`${product.name.replace(/\s+/g, '_')}_Specs.pdf`);
      };
      
      reader.readAsDataURL(blob);
    } catch (e) {
      console.error("Error generating PDF", e);
      alert("Failed to generate PDF. Please try again.");
    }
  };

  return (
    <div className="animate-fade-in relative z-10">
      <Link to="/catalog" className="inline-flex items-center gap-2 text-outline hover:text-primary transition-colors mb-6 font-label-bold text-[14px]">
        <span className="material-symbols-outlined text-[18px]">arrow_back</span>
        Back to Products
      </Link>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="bg-surface-container-high rounded-xl overflow-hidden shadow-[0px_4px_20px_rgba(0,105,92,0.05)] aspect-square relative border border-outline-variant/20">
          <img src={product.image} alt={product.name} className="absolute inset-0 w-full h-full object-cover" />
        </div>
        
        <div className="flex flex-col">
          <div className="flex gap-4 mb-4">
            <span className="px-3 py-1 bg-surface-container-high text-on-surface-variant rounded-full font-label-sm text-[12px] uppercase tracking-wider">{product.category}</span>
            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full font-label-sm text-[12px] uppercase tracking-wider">{product.volume}</span>
          </div>
          
          <h1 className="font-display-lg text-[40px] text-primary-container leading-tight mb-4">
            {product.name}
          </h1>
          
          <p className="font-body-md text-[16px] text-on-surface-variant mb-8">
            {product.description}
          </p>
          
          <div className="bg-surface-container-lowest p-6 rounded-xl border border-surface-container shadow-sm mb-8">
            <h3 className="font-headline-md text-[20px] mb-4 text-on-surface">Key Benefits</h3>
            <ul className="space-y-3">
              {product.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-[20px] fill">check_circle</span>
                  <span className="font-body-md text-[16px] text-on-surface">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="flex flex-col gap-4">
            <div className="mb-2">
              <span className="font-label-sm text-[12px] uppercase text-outline block mb-1">Price</span>
              <span className="font-headline-md text-[24px] text-on-surface">{product.price}</span>
            </div>
            <Link to="/contact" className="w-full bg-primary-container text-on-primary-container text-center py-4 rounded-full font-label-bold text-[16px] hover:bg-surface-tint transition-colors shadow-sm">
              Enquire for Bulk
            </Link>
            <button onClick={handleDownloadPdf} className="w-full border-2 border-outline text-outline text-center py-4 rounded-full font-label-bold text-[16px] hover:bg-surface-container transition-colors cursor-pointer">
              Download Specs (PDF)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
