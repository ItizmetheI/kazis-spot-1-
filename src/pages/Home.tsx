import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuD3ytpok7zeBJgILaRajWllbdbiPy0qesEREshHPyeqvfPRN8vVJu6Q9E2LLZF1CCGMG9zapiK-zN_-MkbvSymfDymvKYDFEoFNPp25EnF7FZoYzWc23T2zYLhf5exefzuz7-fuPTwX6HqYPLjCI55X59ox_VS1jBKytlUOPqB0I3ghTGi51AY5ja_Ailts3qcF_GAhKiLK-v93MjtOJTskCr8d5hzUrE113Hf1-RknmKoXdv9iRk5Sqr8YA9VuFl-7Fhh5IkkchEoG')" }}
        ></div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <div className="mb-6 inline-flex items-center gap-2 bg-black/40 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full">
            <span className="material-symbols-outlined text-primary text-xl">verified_user</span>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-white">Certified Halal</span>
          </div>
          <h1 className="text-white text-6xl md:text-9xl font-black leading-none tracking-tighter mb-6 uppercase italic">
            TASTE THE HEAT.<br/>LOVE THE CRUNCH.
          </h1>
          <p className="text-slate-300 text-lg md:text-2xl mb-10 max-w-2xl mx-auto font-medium">
            Premium smash burgers and artisanal fried chicken crafted with passion. Experience the elite standard of halal fast-casual dining.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-primary text-white px-10 py-5 rounded font-black text-xl uppercase tracking-widest hover:scale-105 transition-transform shadow-2xl shadow-primary/40">
              Order Now
            </button>
            <Link to="/menu" className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-10 py-5 rounded font-black text-xl uppercase tracking-widest hover:bg-white/20 transition-all">
              View Menu
            </Link>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <span className="material-symbols-outlined text-white text-4xl opacity-50">keyboard_double_arrow_down</span>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-32 px-6 md:px-20 bg-background-dark">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border border-neutral-border group">
            <img 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuADRXtHjA-REqljx44tgCVXFySiK5CvhxRnEarLsNzfJTERm3zq8nwbdZlBUH-KI_JXoXJazPKQjt35boOGpJmiM9B4y9GfUT-wh_X7CEH1VNCaYhkbrzF-cVJGyAp1hTau73T2rI7ZmObjYA50KvcPOpdka2P9W0g4iqKcpLmRbkIWKPu3es4CwZC7MSzrrJUuSd3pj5-UxZTzQs3XtMu_bDiAST-Nc91ku0XLYDxNHLSnCBJ5FD50-HQIHI6vb-qulvtykGixn-7j"
              alt="Fried chicken"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark/90 via-transparent to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8">
              <p className="text-primary font-black text-6xl italic leading-none mb-2">#1</p>
              <p className="text-white font-bold uppercase tracking-widest text-sm">Voted Best Chicken in the City</p>
            </div>
          </div>
          <div className="space-y-10">
            <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded font-bold text-xs uppercase tracking-widest">
              The Kazi Standard
            </div>
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-none">Built Different.</h2>
            <p className="text-slate-400 text-xl leading-relaxed">
              At Kazi's Spot, we don't believe in shortcuts. Every smash burger is pressed to perfection on a searing hot griddle to create that signature caramelized crust. Our chicken is hand-breaded daily using a secret blend of spices that packs a punch.
            </p>
            <p className="text-slate-400 text-xl leading-relaxed">
              We source only 100% Halal-certified meats and the freshest local produce. It's not just fast food; it's a commitment to quality you can taste in every single bite.
            </p>
            <div className="flex gap-12 pt-6">
              <div>
                <div className="text-5xl font-black text-primary">0%</div>
                <div className="text-sm uppercase font-bold tracking-widest text-slate-500">Frozen Patties</div>
              </div>
              <div className="w-px h-16 bg-neutral-border"></div>
              <div>
                <div className="text-5xl font-black text-primary">100%</div>
                <div className="text-sm uppercase font-bold tracking-widest text-slate-500">Halal Beef</div>
              </div>
            </div>
            <div className="pt-8">
              <Link to="/about" className="inline-flex items-center gap-2 text-white font-bold uppercase tracking-widest text-sm border-b-2 border-primary pb-1 hover:text-primary transition-colors">
                Read Our Story <span className="material-symbols-outlined">arrow_right_alt</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-32 px-6 md:px-20 bg-neutral-dark relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[40rem] font-black italic select-none">KAZI</div>
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="material-symbols-outlined text-primary text-6xl mb-8">format_quote</span>
          <h2 className="text-3xl md:text-5xl font-medium leading-tight text-slate-100 italic mb-10">
            "Our mission is simple: to serve the highest quality halal food with zero compromise on flavor. We want every customer to leave feeling like they've just had the best meal of their week."
          </h2>
          <div className="flex flex-col items-center">
            <div className="w-16 h-1 bg-primary mb-4"></div>
            <p className="font-black uppercase tracking-[0.3em] text-sm text-primary">Kazi Barkat</p>
            <p className="text-slate-500 text-xs uppercase tracking-widest mt-1">Founder & Head Chef</p>
          </div>
        </div>
      </section>


      {/* How It's Made */}
      <section className="py-20 px-6 md:px-20 bg-neutral-dark border-y border-neutral-border">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 text-center">
          <div className="flex flex-col items-center gap-6">
            <div className="size-20 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20">
              <span className="material-symbols-outlined text-primary text-4xl">pan_tool</span>
            </div>
            <div>
              <h3 className="text-xl font-black uppercase tracking-tight mb-2 italic">Hand Breaded</h3>
              <p className="text-slate-400 text-sm">Our poultry is hand-breaded daily with our custom signature spice blend for maximum crunch.</p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-6">
            <div className="size-20 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20">
              <span className="material-symbols-outlined text-primary text-4xl">local_fire_department</span>
            </div>
            <div>
              <h3 className="text-xl font-black uppercase tracking-tight mb-2 italic">Fried Fresh</h3>
              <p className="text-slate-400 text-sm">We never pre-cook. Every order hits the oil or the griddle only when you say go.</p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-6">
            <div className="size-20 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20">
              <span className="material-symbols-outlined text-primary text-4xl">restaurant</span>
            </div>
            <div>
              <h3 className="text-xl font-black uppercase tracking-tight mb-2 italic">Seasoned to Order</h3>
              <p className="text-slate-400 text-sm">From mild to inferno, we customize the heat levels to your exact preference.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Heat Level System */}
      <section className="py-24 px-6 md:px-20 bg-background-dark">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black uppercase tracking-tighter italic mb-4">Choose Your Heat</h2>
            <p className="text-slate-400 max-w-xl mx-auto">Our specialized spice control system ensures you get exactly the kick you're looking for. Approach Kazi's Hot with extreme caution.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            <div className="bg-neutral-dark border-b-4 border-slate-600 p-8 rounded-lg text-center flex flex-col items-center gap-4">
              <span className="material-symbols-outlined text-slate-400">eco</span>
              <span className="font-black uppercase tracking-widest text-[10px]">No Spice</span>
            </div>
            <div className="bg-neutral-dark border-b-4 border-yellow-500 p-8 rounded-lg text-center flex flex-col items-center gap-4">
              <span className="material-symbols-outlined text-yellow-500">star_half</span>
              <span className="font-black uppercase tracking-widest text-[10px]">Mild</span>
            </div>
            <div className="bg-neutral-dark border-b-4 border-orange-500 p-8 rounded-lg text-center flex flex-col items-center gap-4">
              <span className="material-symbols-outlined text-orange-500">local_fire_department</span>
              <span className="font-black uppercase tracking-widest text-[10px]">Hot</span>
            </div>
            <div className="bg-neutral-dark border-b-4 border-red-500 p-8 rounded-lg text-center flex flex-col items-center gap-4">
              <div className="flex gap-0.5">
                <span className="material-symbols-outlined text-red-500">local_fire_department</span>
                <span className="material-symbols-outlined text-red-500">local_fire_department</span>
              </div>
              <span className="font-black uppercase tracking-widest text-[10px]">Honey Hot</span>
            </div>
            <div className="bg-neutral-dark border-b-4 border-red-700 p-8 rounded-lg text-center flex flex-col items-center gap-4">
              <div className="flex gap-0.5">
                <span className="material-symbols-outlined text-red-700">local_fire_department</span>
                <span className="material-symbols-outlined text-red-700">local_fire_department</span>
                <span className="material-symbols-outlined text-red-700">local_fire_department</span>
              </div>
              <span className="font-black uppercase tracking-widest text-[10px]">Extra Hot</span>
            </div>
            <div className="bg-primary/20 border-b-4 border-primary p-8 rounded-lg text-center flex flex-col items-center gap-4">
              <div className="flex gap-0.5">
                <span className="material-symbols-outlined text-primary">local_fire_department</span>
                <span className="material-symbols-outlined text-primary">local_fire_department</span>
                <span className="material-symbols-outlined text-primary">local_fire_department</span>
                <span className="material-symbols-outlined text-primary">local_fire_department</span>
              </div>
              <span className="font-black uppercase tracking-widest text-[10px] text-primary">Kazi's Hot</span>
            </div>
          </div>
          <div className="mt-8 flex items-center justify-center gap-3 text-slate-500 text-xs font-bold uppercase tracking-widest">
            <span className="material-symbols-outlined text-primary text-sm">warning</span>
            Spice disclaimer: Kazi's Hot is no joke. Order at your own risk. No refunds for being a hero.
          </div>
        </div>
      </section>


      {/* Featured Menu */}
      <section className="py-24 px-6 md:px-20 bg-neutral-dark">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <div className="text-primary font-bold uppercase tracking-widest text-xs mb-2">The Classics</div>
              <h2 className="text-5xl font-black tracking-tighter uppercase italic">Fan Favorites</h2>
            </div>
            <Link to="/menu" className="border-b-2 border-primary text-primary font-bold uppercase tracking-widest text-sm hover:text-white transition-colors pb-1">
              See Full Menu
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Item 1 */}
            <div className="bg-background-dark rounded-xl overflow-hidden border border-neutral-border group cursor-pointer">
              <div className="h-64 overflow-hidden relative">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFEC8fZuDzjFqEXz4EgpoZiNdnAS_Mz3rzHkv4a5Sesct6rws2HP9bTfqVLsKTjK07oJijsaGR6T2EEskL6RFkzo8iB-yXxULT1-iILPHtLMaWQVDHL6UWBp9dHMA36YTDRMuTObb22VtYXZ-5q5BgVLpJe8TpH_Q41OXlH8Vi1p8_ZqcFcsgry50QtzcSRIseIjR8-3ZhVzq4eju-6prkYsIuEPn3PQLQGHPT2li7TP5OF2SX9cNidq81FbSZ92qRDlllKdgDwf6D" alt="1 Slider" referrerPolicy="no-referrer" />
                <div className="absolute top-4 right-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded">Bestseller</div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-black uppercase italic">1 Slider</h3>
                  <span className="text-primary font-bold">$9.99</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">Includes pickles, coleslaw, cheese & Kazi's sauce. Served with fries.</p>
                <button className="w-full py-3 border border-neutral-border hover:bg-primary hover:border-primary transition-all rounded font-bold uppercase text-xs tracking-widest">Add to Order</button>
              </div>
            </div>
            
            {/* Item 2 */}
            <div className="bg-background-dark rounded-xl overflow-hidden border border-neutral-border group cursor-pointer">
              <div className="h-64 overflow-hidden relative">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHS0240gJ4FVnXRCU0RRLdDBJI9jMLcJcKbpTxRbRIN7TBnWPHAAylf4_HlZepkyut6rKD99v_boGhIl4r7RoqJMMQxQWWsjtvuN0FRg_wR2vUG_wUxoHSliKh5ZLsuHLaVi8nfo8xTEp8CY_T5GruFrP_r6ujIPLtdLoLoWDvCac4BqXyP7_DvRsghkSAwrtLgEwA5ZODrPhNz4wodYyIQYVjN02_gdq14ZxHZ6Q-mCnIzQk_3TAbchiUDdcjNd64xm9HUNw1uEgI" alt="2 Sliders" referrerPolicy="no-referrer" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-black uppercase italic">2 Sliders</h3>
                  <span className="text-primary font-bold">$14.99</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">Double the crunch. Two sliders with pickles, coleslaw, cheese & Kazi's sauce. Served with fries.</p>
                <button className="w-full py-3 border border-neutral-border hover:bg-primary hover:border-primary transition-all rounded font-bold uppercase text-xs tracking-widest">Add to Order</button>
              </div>
            </div>

            {/* Item 3 */}
            <div className="bg-background-dark rounded-xl overflow-hidden border border-neutral-border group cursor-pointer">
              <div className="h-64 overflow-hidden relative">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDH2RyCi2C1K0cWr6yiwhMw1h8nYa0FNxdzyPj1hYMhu7nNjgmglJt_JhVoWUU2zQ5QJzuAhMIvFLl6lKdfVKAEtm5TcZLV7Nu7eCWfcJTma5NHcwpVPayeQXxhYuBupndB79Ldm8x6Um6sFIm0NCEVPDdbJK0m1bX7RBG-iqgUy3q_4eEdTp-fbZXnTKtKN8DkRM8bNL7vHHPa8RF7epGJPBNany-XiX1eUcHhUYQBFdBxkfSxd05zUu60lBlJXwYnWxFA1weqvmfg" alt="1 Tender + 1 Slider" referrerPolicy="no-referrer" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-black uppercase italic">1 Tender + 1 Slider</h3>
                  <span className="text-primary font-bold">$13.99</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">The best of both worlds. One jumbo tender and one slider with all the fixings. Served with fries.</p>
                <button className="w-full py-3 border border-neutral-border hover:bg-primary hover:border-primary transition-all rounded font-bold uppercase text-xs tracking-widest">Add to Order</button>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Catering Section */}
      <section className="py-32 px-6 md:px-20 bg-background-dark border-t border-neutral-border">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
            <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded font-bold text-xs uppercase tracking-widest">
              Events & Parties
            </div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-none">Catering That Crushes.</h2>
            <p className="text-slate-400 text-xl leading-relaxed">
              Bringing the heat to your next event? From office lunches to wedding late-night snacks, Kazi's Spot offers full-service catering that will have your guests talking for weeks.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-slate-100 font-bold uppercase tracking-widest text-sm">
                <span className="material-symbols-outlined text-primary">check_circle</span>
                Customizable Slider Platters
              </li>
              <li className="flex items-center gap-3 text-slate-100 font-bold uppercase tracking-widest text-sm">
                <span className="material-symbols-outlined text-primary">check_circle</span>
                Jumbo Tender Buckets
              </li>
              <li className="flex items-center gap-3 text-slate-100 font-bold uppercase tracking-widest text-sm">
                <span className="material-symbols-outlined text-primary">check_circle</span>
                On-Site Smash Station Available
              </li>
            </ul>
            <button className="bg-primary text-white px-8 py-4 rounded font-black text-sm uppercase tracking-widest hover:bg-primary/80 transition-all">
              Inquire About Catering
            </button>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoZ0caOPxcC-dv5xFSFs7uvQ0z8MLFFiWojUdMNhh2CFx86tLh6uZUM92Jtf_llfYvqIxvfdSkr2Kb2rM9Bo31qyCJS8eAduGVhUMFW2ejS9SKsuOFboetzsgc5lxdrftMMOtvbOdPuq_xNK7BA2cnDFXk7uW3q_YO-ir243lvAJLPRwP08Q6MmU199DjMXX7lWerg0n_ZtfQGrdJ2qAnQikvxaJEIuYWgQju35UcRckJEhmwmpdSHJF445NZqQZWN9Cw6-dRPqxQL" alt="Catering 1" className="rounded-xl aspect-square object-cover border border-neutral-border" referrerPolicy="no-referrer" />
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3ytpok7zeBJgILaRajWllbdbiPy0qesEREshHPyeqvfPRN8vVJu6Q9E2LLZF1CCGMG9zapiK-zN_-MkbvSymfDymvKYDFEoFNPp25EnF7FZoYzWc23T2zYLhf5exefzuz7-fuPTwX6HqYPLjCI55X59ox_VS1jBKytlUOPqB0I3ghTGi51AY5ja_Ailts3qcF_GAhKiLK-v93MjtOJTskCr8d5hzUrE113Hf1-RknmKoXdv9iRk5Sqr8YA9VuFl-7Fhh5IkkchEoG" alt="Catering 2" className="rounded-xl aspect-square object-cover border border-neutral-border mt-8" referrerPolicy="no-referrer" />
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 px-6 md:px-20 bg-background-dark overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <div className="mb-12 text-center">
            <div className="flex items-center justify-center gap-1 text-primary mb-4">
              <span className="material-symbols-outlined fill-current">star</span>
              <span className="material-symbols-outlined fill-current">star</span>
              <span className="material-symbols-outlined fill-current">star</span>
              <span className="material-symbols-outlined fill-current">star</span>
              <span className="material-symbols-outlined fill-current">star_half</span>
              <span className="ml-2 text-white font-black text-2xl">4.8</span>
            </div>
            <p className="text-slate-500 uppercase font-bold tracking-widest text-xs">Based on 1,200+ Google Reviews</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 w-full">
            <div className="p-10 bg-neutral-dark rounded-xl border border-neutral-border relative">
              <span className="material-symbols-outlined text-primary/20 text-7xl absolute top-4 left-4 -scale-x-100">format_quote</span>
              <p className="text-xl font-medium relative z-10 italic leading-relaxed mb-6">"Easily the best halal burger spot in the city. The crust on the smash patties is insane and that heat level on the chicken is actually legitimate."</p>
              <div className="flex items-center gap-4 relative z-10">
                <div className="size-10 rounded-full bg-slate-700"></div>
                <div>
                  <div className="font-bold text-sm uppercase">Marcus J.</div>
                  <div className="text-slate-500 text-xs">Local Guide</div>
                </div>
              </div>
            </div>
            <div className="p-10 bg-neutral-dark rounded-xl border border-neutral-border relative">
              <span className="material-symbols-outlined text-primary/20 text-7xl absolute top-4 left-4 -scale-x-100">format_quote</span>
              <p className="text-xl font-medium relative z-10 italic leading-relaxed mb-6">"The Inferno chicken tenders changed my life. Service is fast even when they're busy, and the vibe is just premium. Kazi's is the new standard."</p>
              <div className="flex items-center gap-4 relative z-10">
                <div className="size-10 rounded-full bg-slate-700"></div>
                <div>
                  <div className="font-bold text-sm uppercase">Sara K.</div>
                  <div className="text-slate-500 text-xs">Food Critic</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
