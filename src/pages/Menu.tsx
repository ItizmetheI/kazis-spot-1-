export default function Menu() {
  const menuItems = [
    {
      id: 1,
      name: "1 Slider",
      price: 9.99,
      description: "Includes pickles, coleslaw, cheese & Kazi's sauce",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFEC8fZuDzjFqEXz4EgpoZiNdnAS_Mz3rzHkv4a5Sesct6rws2HP9bTfqVLsKTjK07oJijsaGR6T2EEskL6RFkzo8iB-yXxULT1-iILPHtLMaWQVDHL6UWBp9dHMA36YTDRMuTObb22VtYXZ-5q5BgVLpJe8TpH_Q41OXlH8Vi1p8_ZqcFcsgry50QtzcSRIseIjR8-3ZhVzq4eju-6prkYsIuEPn3PQLQGHPT2li7TP5OF2SX9cNidq81FbSZ92qRDlllKdgDwf6D"
    },
    {
      id: 2,
      name: "2 Sliders",
      price: 14.99,
      description: "Includes pickles, coleslaw, cheese & Kazi's sauce",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHS0240gJ4FVnXRCU0RRLdDBJI9jMLcJcKbpTxRbRIN7TBnWPHAAylf4_HlZepkyut6rKD99v_boGhIl4r7RoqJMMQxQWWsjtvuN0FRg_wR2vUG_wUxoHSliKh5ZLsuHLaVi8nfo8xTEp8CY_T5GruFrP_r6ujIPLtdLoLoWDvCac4BqXyP7_DvRsghkSAwrtLgEwA5ZODrPhNz4wodYyIQYVjN02_gdq14ZxHZ6Q-mCnIzQk_3TAbchiUDdcjNd64xm9HUNw1uEgI"
    },
    {
      id: 3,
      name: "2 Tenders",
      price: 12.99,
      description: "Includes toast, pickles & Kazi's sauce",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAIOPFO-1Fza25efvZKrwvLsecXO6ZK5LZ1MyL7Y_hIr1gc6c4vHjKeeYBFDjXAD11O3QvDSsmAEfwaqPChUuzIHojs4zHdG7xY1uoDunIVIsxWhhCpdjbC7R1YTUxv-wEgRyMDXbY0OTc5vBbb67pA640fP0-eTA_12kOmUZJc4go3-x7IWn7bWnom8nsrnXTF7GXQhbk2GqSvfyP_7Wmk-g4v6lxnhlB4ta0yILCUjKDoqWN-gvxHnC868kfnc_ts0K4XUAov5hfN"
    },
    {
      id: 4,
      name: "1 Tender + 1 Slider",
      price: 13.99,
      description: "Includes pickles, coleslaw, cheese and Kazi's sauce",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDH2RyCi2C1K0cWr6yiwhMw1h8nYa0FNxdzyPj1hYMhu7nNjgmglJt_JhVoWUU2zQ5QJzuAhMIvFLl6lKdfVKAEtm5TcZLV7Nu7eCWfcJTma5NHcwpVPayeQXxhYuBupndB79Ldm8x6Um6sFIm0NCEVPDdbJK0m1bX7RBG-iqgUy3q_4eEdTp-fbZXnTKtKN8DkRM8bNL7vHHPa8RF7epGJPBNany-XiX1eUcHhUYQBFdBxkfSxd05zUu60lBlJXwYnWxFA1weqvmfg"
    },
    {
      id: 5,
      name: "1 Tender Wrap",
      price: 9.99,
      description: "Includes pickles, coleslaw, cheese & Kazi's sauce",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuATvpnYS1qbdIg3Z7cOVOc9ixlNJ7SfNs8sEZ72CON7bVYoVvNpolkiQYxwJohIgaFxiqm1xpTDaBllJPmpCURJynkkhrtH6ujar95JPe-nekWWnHX-UmPAgGrC6QAmUo8_Bl1FlGi1XHbtHB-fbtVo3omSMLFw904mYgoVWrI6D2FBfOtKqsDznojCyVlco7pIP_F3zXUoJLfgHZMf2CS58LQ-4NDfVGLxp4RtdVqzc2ZeSm3Kv6C8RntWtv4zF_yGG7I_ApRsdUHN"
    },
    {
      id: 6,
      name: "Loaded Fries",
      price: 13.99,
      description: "Includes waffle fries, cheese, chopped tenders & Kazi's sauce",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD3ytpok7zeBJgILaRajWllbdbiPy0qesEREshHPyeqvfPRN8vVJu6Q9E2LLZF1CCGMG9zapiK-zN_-MkbvSymfDymvKYDFEoFNPp25EnF7FZoYzWc23T2zYLhf5exefzuz7-fuPTwX6HqYPLjCI55X59ox_VS1jBKytlUOPqB0I3ghTGi51AY5ja_Ailts3qcF_GAhKiLK-v93MjtOJTskCr8d5hzUrE113Hf1-RknmKoXdv9iRk5Sqr8YA9VuFl-7Fhh5IkkchEoG"
    },
    {
      id: 7,
      name: "Mac Supreme",
      price: 12.99,
      description: "Includes mac, cheese, chopped tenders & Kazi's sauce",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuADRXtHjA-REqljx44tgCVXFySiK5CvhxRnEarLsNzfJTERm3zq8nwbdZlBUH-KI_JXoXJazPKQjt35boOGpJmiM9B4y9GfUT-wh_X7CEH1VNCaYhkbrzF-cVJGyAp1hTau73T2rI7ZmObjYA50KvcPOpdka2P9W0g4iqKcpLmRbkIWKPu3es4CwZC7MSzrrJUuSd3pj5-UxZTzQs3XtMu_bDiAST-Nc91ku0XLYDxNHLSnCBJ5FD50-HQIHI6vb-qulvtykGixn-7j"
    },
    {
      id: 8,
      name: "Mac N' Steak",
      price: 14.99,
      description: "Includes mac, waffle fries, cheese, chopped chicken tenders & Kazi's sauce",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoZ0caOPxcC-dv5xFSFs7uvQ0z8MLFFiWojUdMNhh2CFx86tLh6uZUM92Jtf_llfYvqIxvfdSkr2Kb2rM9Bo31qyCJS8eAduGVhUMFW2ejS9SKsuOFboetzsgc5lxdrftMMOtvbOdPuq_xNK7BA2cnDFXk7uW3q_YO-ir243lvAJLPRwP08Q6MmU199DjMXX7lWerg0n_ZtfQGrdJ2qAnQikvxaJEIuYWgQju35UcRckJEhmwmpdSHJF445NZqQZWN9Cw6-dRPqxQL"
    }
  ];

  const spiceLevels = [
    { name: "No Spice", color: "bg-slate-500" },
    { name: "Mild", color: "bg-yellow-500" },
    { name: "Hot", color: "bg-orange-500" },
    { name: "Honey Hot", color: "bg-red-500" },
    { name: "Extra Hot", color: "bg-red-700" },
    { name: "Kazi's Hot", color: "bg-red-900" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-20 py-10">
      {/* Hero Category Banner */}
      <div className="relative w-full h-[300px] rounded-xl overflow-hidden mb-12 border border-neutral-border">
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/40 to-transparent z-10"></div>
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoZ0caOPxcC-dv5xFSFs7uvQ0z8MLFFiWojUdMNhh2CFx86tLh6uZUM92Jtf_llfYvqIxvfdSkr2Kb2rM9Bo31qyCJS8eAduGVhUMFW2ejS9SKsuOFboetzsgc5lxdrftMMOtvbOdPuq_xNK7BA2cnDFXk7uW3q_YO-ir243lvAJLPRwP08Q6MmU199DjMXX7lWerg0n_ZtfQGrdJ2qAnQikvxaJEIuYWgQju35UcRckJEhmwmpdSHJF445NZqQZWN9Cw6-dRPqxQL" 
          alt="Gourmet Smash Burger" 
          className="w-full h-full object-cover" 
          referrerPolicy="no-referrer"
        />
        <div className="absolute bottom-8 left-8 z-20">
          <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded mb-3 inline-block uppercase tracking-widest">Premium Halal</span>
          <h2 className="text-slate-100 text-5xl font-bold uppercase tracking-tighter">The Full Menu</h2>
          <p className="text-slate-300 mt-2 max-w-md">Taste the Heat - Love the Crunch. All Entrees Served With Fries!</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Main Menu Section */}
        <div className="flex-1 space-y-20">
          
          {/* MAIN MENU ITEMS */}
          <section id="main-menu">
            <h3 className="text-primary text-3xl font-bold uppercase tracking-tighter mb-8 flex items-center gap-4">
              <span className="h-px bg-primary flex-1"></span>
              Signature Entrees
              <span className="h-px bg-primary flex-1"></span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {menuItems.map((item) => (
                <div key={item.id} className="group flex gap-4 p-4 rounded-xl border border-neutral-border bg-neutral-border/10 hover:bg-neutral-border/20 transition-all relative">
                  <div className="absolute -top-2 -left-2 bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-black text-lg border-2 border-background-dark z-10">
                    #{item.id}
                  </div>
                  <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0 border border-neutral-border">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="text-slate-100 font-bold text-lg uppercase">{item.name}</h4>
                      <span className="text-primary font-bold">${item.price}</span>
                    </div>
                    <p className="text-slate-400 text-sm mt-1 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SPICE LEVELS */}
          <section id="spice-levels" className="bg-neutral-border/10 border border-neutral-border rounded-xl p-8">
            <h3 className="text-primary text-2xl font-bold uppercase tracking-tighter mb-6 text-center">Choose Your Heat</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
              {spiceLevels.map((level) => (
                <div key={level.name} className="flex flex-col items-center gap-2">
                  <div className={`w-10 h-10 rounded-full ${level.color} flex items-center justify-center shadow-lg`}>
                    <span className="material-symbols-outlined text-white text-xl">local_fire_department</span>
                  </div>
                  <span className="text-slate-100 text-[10px] font-bold uppercase tracking-widest text-center">{level.name}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar Column */}
        <aside className="w-full lg:w-80 space-y-12">
          {/* Special Bites */}
          <div className="bg-neutral-border/10 border border-neutral-border rounded-xl p-6">
            <h4 className="text-primary font-bold uppercase tracking-widest text-sm mb-6 pb-2 border-b border-neutral-border">Kazi's Special Bites</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-300 font-bold uppercase">6 PCS</span>
                <span className="text-primary font-bold">$4.99</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-300 font-bold uppercase">12 PCS</span>
                <span className="text-primary font-bold">$9.99</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-300 font-bold uppercase">18 PCS</span>
                <span className="text-primary font-bold">$14.99</span>
              </div>
            </div>
          </div>

          {/* SIDES SECTION */}
          <section className="space-y-8" id="sides">
            <h3 className="text-primary text-xl font-bold uppercase tracking-widest pb-2 border-b-2 border-primary inline-block">Sides</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-slate-100 font-bold uppercase text-sm">Crinkle Cut Fries</p>
                  <p className="text-slate-500 text-xs">House seasoning</p>
                </div>
                <span className="text-primary font-bold">$4.99</span>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-slate-100 font-bold uppercase text-sm">Waffle Fries</p>
                  <p className="text-slate-500 text-xs">Crispy & seasoned</p>
                </div>
                <span className="text-primary font-bold">$5.99</span>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-slate-100 font-bold uppercase text-sm">Mac & Cheese</p>
                  <p className="text-slate-500 text-xs">Creamy house blend</p>
                </div>
                <span className="text-primary font-bold">$6.99</span>
              </div>
            </div>

            <h3 className="text-primary text-xl font-bold uppercase tracking-widest pb-2 border-b-2 border-primary inline-block pt-6">Beverages</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-slate-100 font-bold uppercase text-sm">Fountain Soda</p>
                <span className="text-primary font-bold">$2.99</span>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-slate-100 font-bold uppercase text-sm">Iced Tea</p>
                <span className="text-primary font-bold">$3.49</span>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-slate-100 font-bold uppercase text-sm">Classic Milkshakes</p>
                  <p className="text-slate-500 text-xs">Vanilla, Choc, Strawberry</p>
                </div>
                <span className="text-primary font-bold">$6.99</span>
              </div>
            </div>
          </section>

          {/* Loyalty Promo */}
          <div className="bg-gradient-to-br from-primary to-red-900 rounded-xl p-6 text-white text-center">
            <span className="material-symbols-outlined text-4xl mb-2">stars</span>
            <h4 className="font-bold text-lg uppercase leading-tight mb-2">Join the Spot Club</h4>
            <p className="text-white/80 text-xs mb-4">Earn points on every order. 100 points = Free Slider.</p>
            <button className="bg-white text-primary px-4 py-2 rounded-lg text-xs font-bold uppercase w-full">Sign Up Free</button>
          </div>
        </aside>
      </div>
    </div>
  );
}

