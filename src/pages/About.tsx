export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-20 py-10">
      {/* Hero Section */}
      <div className="relative w-full h-[400px] rounded-xl overflow-hidden mb-16 border border-neutral-border">
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/60 to-transparent z-10"></div>
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3ytpok7zeBJgILaRajWllbdbiPy0qesEREshHPyeqvfPRN8vVJu6Q9E2LLZF1CCGMG9zapiK-zN_-MkbvSymfDymvKYDFEoFNPp25EnF7FZoYzWc23T2zYLhf5exefzuz7-fuPTwX6HqYPLjCI55X59ox_VS1jBKytlUOPqB0I3ghTGi51AY5ja_Ailts3qcF_GAhKiLK-v93MjtOJTskCr8d5hzUrE113Hf1-RknmKoXdv9iRk5Sqr8YA9VuFl-7Fhh5IkkchEoG" 
          alt="Kazi's Spot Kitchen" 
          className="w-full h-full object-cover" 
        />
        <div className="absolute bottom-10 left-10 z-20 max-w-2xl">
          <h1 className="text-slate-100 text-5xl md:text-7xl font-black uppercase tracking-tighter italic mb-4">Our Story</h1>
          <p className="text-slate-300 text-lg md:text-xl font-medium leading-relaxed">
            From a backyard grill to the city's premier halal smash burger destination.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
        <div className="space-y-6">
          <h2 className="text-primary text-3xl font-black uppercase tracking-tighter italic">The Beginning</h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            Kazi's Spot started in 2018 with a simple frustration: finding a truly great, 100% halal burger was nearly impossible. We were tired of compromising on quality, flavor, and experience just to meet dietary requirements.
          </p>
          <p className="text-slate-400 text-lg leading-relaxed">
            Armed with a cast-iron skillet, a custom blend of premium halal beef, and a relentless pursuit of the perfect crust, founder Tariq Kazi started smashing patties in his backyard for friends and family.
          </p>
        </div>
        <div className="relative aspect-square rounded-xl overflow-hidden border border-neutral-border">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuADRXtHjA-REqljx44tgCVXFySiK5CvhxRnEarLsNzfJTERm3zq8nwbdZlBUH-KI_JXoXJazPKQjt35boOGpJmiM9B4y9GfUT-wh_X7CEH1VNCaYhkbrzF-cVJGyAp1hTau73T2rI7ZmObjYA50KvcPOpdka2P9W0g4iqKcpLmRbkIWKPu3es4CwZC7MSzrrJUuSd3pj5-UxZTzQs3XtMu_bDiAST-Nc91ku0XLYDxNHLSnCBJ5FD50-HQIHI6vb-qulvtykGixn-7j" 
            alt="Grilling burgers" 
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
        <div className="order-2 md:order-1 relative aspect-square rounded-xl overflow-hidden border border-neutral-border">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIOPFO-1Fza25efvZKrwvLsecXO6ZK5LZ1MyL7Y_hIr1gc6c4vHjKeeYBFDjXAD11O3QvDSsmAEfwaqPChUuzIHojs4zHdG7xY1uoDunIVIsxWhhCpdjbC7R1YTUxv-wEgRyMDXbY0OTc5vBbb67pA640fP0-eTA_12kOmUZJc4go3-x7IWn7bWnom8nsrnXTF7GXQhbk2GqSvfyP_7Wmk-g4v6lxnhlB4ta0yILCUjKDoqWN-gvxHnC868kfnc_ts0K4XUAov5hfN" 
            alt="Spices and ingredients" 
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
          />
        </div>
        <div className="order-1 md:order-2 space-y-6">
          <h2 className="text-primary text-3xl font-black uppercase tracking-tighter italic">The Standard</h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            We don't believe in shortcuts. Every burger is smashed to order on a searing hot griddle to create our signature caramelized crust. Our chicken is hand-breaded daily using a secret blend of spices that packs a punch.
          </p>
          <p className="text-slate-400 text-lg leading-relaxed">
            We source only 100% Halal-certified meats and the freshest local produce. It's not just fast food; it's a commitment to quality you can taste in every single bite. We elevate the fast-casual experience without losing the soul of street food.
          </p>
        </div>
      </div>

      <div className="bg-neutral-dark border border-neutral-border rounded-xl p-12 text-center max-w-4xl mx-auto">
        <span className="material-symbols-outlined text-primary text-5xl mb-6">verified_user</span>
        <h2 className="text-slate-100 text-3xl font-black uppercase tracking-tighter italic mb-6">Our Promise</h2>
        <p className="text-slate-400 text-xl leading-relaxed italic">
          "To serve the highest quality, unapologetically flavorful halal food to our community, creating a spot where everyone feels welcome and every bite is memorable."
        </p>
        <p className="text-primary font-bold uppercase tracking-widest mt-8">- Tariq Kazi, Founder</p>
      </div>
    </div>
  );
}
