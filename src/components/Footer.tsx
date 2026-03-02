import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-neutral-dark/20 border-t border-neutral-border mt-20 py-12 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-primary">
            <span className="material-symbols-outlined text-2xl">restaurant</span>
            <h2 className="text-slate-100 text-lg font-bold tracking-tighter uppercase">Kazi's Spot</h2>
          </div>
          <p className="text-slate-400 text-sm">
            Serving the finest Halal smash burgers and hand-breaded chicken in the city since 2018.
          </p>
        </div>
        
        <div>
          <h5 className="text-slate-100 font-bold uppercase text-sm mb-6 tracking-widest">Navigation</h5>
          <ul className="space-y-3 text-sm text-slate-400">
            <li><Link to="/menu" className="hover:text-primary transition-colors">Menu</Link></li>
            <li><a href="#" className="hover:text-primary transition-colors">Order Online</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Rewards</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Catering</a></li>
          </ul>
        </div>
        
        <div>
          <h5 className="text-slate-100 font-bold uppercase text-sm mb-6 tracking-widest">Find Us</h5>
          <p className="text-sm text-slate-400 leading-relaxed">
            123 Burger Lane<br />
            Flavor Town, FT 54321<br />
            (555) 012-3456
          </p>
        </div>
        
        <div>
          <h5 className="text-slate-100 font-bold uppercase text-sm mb-6 tracking-widest">Hours</h5>
          <ul className="space-y-2 text-xs text-slate-400">
            <li className="flex justify-between"><span>Mon - Thu:</span> <span>11am - 11pm</span></li>
            <li className="flex justify-between"><span>Fri - Sat:</span> <span>11am - 2am</span></li>
            <li className="flex justify-between"><span>Sun:</span> <span>12pm - 10pm</span></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto border-t border-neutral-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-500 text-xs">© 2024 Kazi's Spot. All Beef is 100% Halal Certified.</p>
        <div className="flex gap-6">
          <a href="#" className="text-slate-500 hover:text-primary"><span className="material-symbols-outlined text-lg">brand_awareness</span></a>
          <a href="#" className="text-slate-500 hover:text-primary"><span className="material-symbols-outlined text-lg">public</span></a>
          <a href="#" className="text-slate-500 hover:text-primary"><span className="material-symbols-outlined text-lg">share</span></a>
        </div>
      </div>
    </footer>
  );
}
