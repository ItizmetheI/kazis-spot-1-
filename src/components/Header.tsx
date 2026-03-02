import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-border bg-background-dark/95 backdrop-blur-md px-6 md:px-20 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between whitespace-nowrap">
        <div className="flex items-center gap-10">
          <Link to="/" className="flex items-center gap-3 text-primary">
            <span className="material-symbols-outlined text-4xl">restaurant</span>
            <h1 className="text-slate-100 text-2xl font-bold tracking-tighter uppercase">Kazi's Spot</h1>
          </Link>
          <nav className="hidden lg:flex items-center gap-8">
            <Link 
              to="/menu" 
              className={`text-sm font-bold uppercase tracking-wider transition-colors ${isActive('/menu') ? 'text-primary border-b-2 border-primary pb-1' : 'text-slate-300 hover:text-primary'}`}
            >
              Menu
            </Link>
            <Link 
              to="/about" 
              className={`text-sm font-bold uppercase tracking-wider transition-colors ${isActive('/about') ? 'text-primary border-b-2 border-primary pb-1' : 'text-slate-300 hover:text-primary'}`}
            >
              Our Story
            </Link>
            <a href="#" className="text-slate-300 hover:text-primary transition-colors text-sm font-medium uppercase tracking-wider">
              Locations
            </a>
            <a href="#" className="text-slate-300 hover:text-primary transition-colors text-sm font-medium uppercase tracking-wider">
              Contact
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center bg-neutral-dark rounded-lg px-3 py-1.5 border border-white/5">
            <span className="material-symbols-outlined text-slate-400 text-xl">search</span>
            <input 
              type="text" 
              placeholder="Find your flavor..." 
              className="bg-transparent border-none focus:ring-0 text-sm text-slate-100 placeholder:text-slate-500 w-48 outline-none" 
            />
          </div>
          <button className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-lg text-sm font-bold uppercase tracking-widest transition-all shadow-lg shadow-primary/20">
            Order Now
          </button>
        </div>
      </div>
    </header>
  );
}
