import { Link } from 'react-router-dom';
import { products } from '../data/products';

export default function Catalog() {
  return (
    <>
      <div className="mb-lg text-center relative z-10">
        <h2 className="font-display-lg text-[36px] text-primary tracking-tighter mb-4">Professional Grade</h2>
        <p className="font-body-lg text-[18px] text-outline max-w-2xl mx-auto">Explore our high-performance cleaning solutions designed for both commercial environments and modern households. Clinical efficacy meets sustainable design.</p>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-xl">
        {products.map(product => (
          <Link to={`/product/${product.id}`} key={product.id} className="group relative bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0px_4px_20px_rgba(0,105,92,0.05)] border border-surface-variant hover:border-primary hover:shadow-[inset_0_0_0_1px_rgba(0,105,92,0.3)] transition-all duration-300 text-left h-56 flex flex-col justify-end p-4">
            <div className="absolute inset-0 z-0">
                <img src={product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={product.name} />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent z-10"></div>
            
            <div className="relative z-20 flex flex-col items-start h-full justify-end">
              <span className="font-label-sm text-[10px] uppercase tracking-wider text-surface-bright mb-1 opacity-90">{product.category} &bull; {product.volume}</span>
              <h3 className="font-headline-md text-[20px] text-on-primary leading-tight">{product.name}</h3>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
