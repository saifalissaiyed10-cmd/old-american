/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  ShoppingCart, 
  ChevronDown, 
  Menu, 
  X, 
  Play, 
  ChevronLeft, 
  ChevronRight,
  Youtube,
  Instagram,
  Facebook,
  Linkedin
} from 'lucide-react';

// --- DATA ---

const MANTEL_COLLECTION = [
  { id: 1, name: 'VERONA', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', badge: 'NEW' },
  { id: 2, name: 'CHATEAU', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', badge: '' },
  { id: 3, name: 'VOGUE', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', badge: 'SALE', badgeColor: '#b5a38a' },
  { id: 4, name: 'ADAGIO', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', badge: '' },
  { id: 5, name: 'DEFINITION', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', badge: '' },
  { id: 6, name: 'TORI', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', badge: 'SALE', badgeColor: '#b5a38a' },
];

const TIMELESS_COLLECTION = [
  { id: 1, name: 'BOLERO', image: 'https://images.unsplash.com/photo-1585412727339-54e4bae3bbfc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', badge: '' },
  { id: 2, name: 'FRENCH COUNTRY', image: 'https://images.unsplash.com/photo-1598928506311-c55dd580d5cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', badge: '' },
  { id: 3, name: 'WESTMINSTER', image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', badge: '' },
];

const FOUNDATION_COLLECTION = [
  { id: 1, name: 'AUSTIN', image: 'https://images.unsplash.com/photo-1600607687644-aac4c1566905?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', badge: '' },
  { id: 2, name: 'MAYFAIR', image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', badge: '' },
  { id: 3, name: 'PROVENCE', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', badge: '' },
  { id: 4, name: 'KENT', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', badge: '' },
  { id: 5, name: 'SOHO', image: 'https://images.unsplash.com/photo-1600585154166-d8897c8f939b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', badge: '' },
];

// --- COMPONENTS ---

const ProductCard = ({ product }: { product: any }) => (
  <div className="relative group overflow-hidden bg-[#FAF3E9] rounded-2xl border border-secondary/10 shadow-sm transition-all hover:shadow-2xl hover:-translate-y-1 aspect-[4/3] cursor-pointer">
    <img 
      src={product.image} 
      alt={product.name} 
      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
    />
    
    {/* Badge/Ribbon */}
    {product.badge && (
      <div 
        className={`absolute top-4 left-4 px-3 py-1 text-white text-[10px] font-extrabold uppercase tracking-widest rounded-lg shadow-sm z-10 ${
          product.badge === 'SALE' ? 'bg-accent' : 'bg-primary text-secondary'
        }`}
      >
        {product.badge}
      </div>
    )}

    {/* Label Overlay */}
    <div className="absolute w-[calc(100%-2rem)] bottom-4 left-4 right-4 bg-[#FDFBF7]/95 backdrop-blur-md p-3.5 rounded-xl border border-secondary/10 shadow-sm transition-all duration-300 group-hover:bg-[#FDFBF7]">
      <h3 className="text-center text-sm md:text-base font-serif font-bold tracking-tight text-secondary uppercase">
        {product.name}
      </h3>
    </div>
  </div>
);

const NavbarItem = ({ title }: { title: string }) => (
  <div className="flex items-center text-sm font-semibold text-secondary/70 hover:text-primary cursor-pointer py-2 transition-colors">
    {title}
    <ChevronDown className="w-3.5 h-3.5 ml-1.5 opacity-50" />
  </div>
);

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans bg-background text-secondary flex flex-col relative pb-12">
      
      {/* 1. Top Announcement Bar */}
      <div className="bg-secondary text-[#FDFBF7] text-center py-2.5 text-xs sm:text-sm font-semibold tracking-wide z-50 relative uppercase">
        NO TARIFFS &ndash; COAST TO COAST USA
      </div>

      {/* 2. Main Navbar */}
      <header className={`sticky top-0 w-full bg-[#FDFBF7]/95 backdrop-blur-md z-40 transition-all duration-300 border-b border-secondary/10 ${isScrolled ? 'shadow-md py-4' : 'py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 font-serif font-bold text-2xl tracking-tighter text-secondary">
            <div className="w-8 h-8 rounded-lg bg-primary"></div>
            DreamCast
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            <NavbarItem title="Platform" />
            <NavbarItem title="Solutions" />
            <NavbarItem title="Pricing" />
            <NavbarItem title="Resources" />
            <NavbarItem title="About" />
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center space-x-6">
            <a href="tel:866-316-6502" className="flex items-center text-sm font-bold text-secondary/70 hover:text-primary transition-colors">
              <Phone className="w-4 h-4 mr-2" />
              866-316-6502
            </a>
            <button className="text-secondary/70 hover:text-secondary transition-colors">
              <ShoppingCart className="w-5 h-5" />
            </button>
            <button className="px-5 py-2.5 rounded-lg bg-secondary text-[#FDFBF7] font-semibold text-sm hover:bg-secondary/90 transition-all shadow-sm">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center space-x-4">
            <button className="text-secondary/70">
              <ShoppingCart className="w-5 h-5" />
            </button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-secondary">
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-[#FDFBF7] border-t border-secondary/10 p-4 shadow-xl flex flex-col space-y-4">
             {['Platform', 'Solutions', 'Pricing', 'Resources', 'About'].map(item => (
                <div key={item} className="flex justify-between items-center py-3 border-b border-secondary/10 text-sm font-bold text-secondary/80">
                  {item}
                  <ChevronDown className="w-4 h-4 text-secondary/40" />
                </div>
             ))}
             <div className="pt-4 pb-2 flex flex-col space-y-3">
               <a href="tel:866-316-6502" className="flex items-center justify-center py-2 text-sm font-bold text-secondary bg-background rounded-lg">
                <Phone className="w-4 h-4 mr-2" />
                866-316-6502
               </a>
               <button className="w-full px-5 py-3 rounded-lg bg-secondary text-[#FDFBF7] font-semibold text-sm hover:bg-secondary/90 transition-all shadow-sm">
                 Get Started
               </button>
             </div>
          </div>
        )}
      </header>

      {/* 3. Hero Section */}
      <section className="w-full h-[50vh] md:h-[60vh] lg:h-[75vh] relative bg-secondary overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="Elegant DreamCast Fireplace in living room" 
          className="w-full h-full object-cover mix-blend-overlay opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <h1 className="text-[#FDFBF7] text-5xl md:text-7xl font-serif font-bold tracking-tight drop-shadow-xl text-center px-4 max-w-4xl">
              Decision-making, accelerated.
            </h1>
        </div>
      </section>

      {/* 4. Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20 space-y-32">
        
        {/* Fireplace Mantels Collection */}
        <section className="flex flex-col items-center">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-secondary text-center mb-6 tracking-tight uppercase">
            Fireplace Mantels Collection
          </h2>
          <p className="text-center text-secondary/80 max-w-3xl mb-12 text-lg leading-relaxed">
            We offer a variety of elegant designs to suit modern and traditional spaces. Need help selecting a fireplace? Our professional team is available to help. Fully custom mantels work is also available.
            <br/><br/>
            Let&apos;s find your dream fireplace.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 w-full">
            {MANTEL_COLLECTION.map(product => (
              <ProductCard key={`mantel-${product.id}`} product={product} />
            ))}
          </div>
        </section>

        {/* Timeless Collection */}
        <section className="flex flex-col items-center">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-secondary text-center mb-12 tracking-tight uppercase">
            Timeless Collection
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 w-full">
            {TIMELESS_COLLECTION.map(product => (
              <ProductCard key={`timeless-${product.id}`} product={product} />
            ))}
          </div>
        </section>

        {/* Foundation Collection */}
        <section className="flex flex-col items-center">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-secondary text-center mb-12 tracking-tight uppercase">
            Foundation Collection
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 w-full justify-center">
             {FOUNDATION_COLLECTION.slice(0,3).map(product => (
              <ProductCard key={`foundation-top-${product.id}`} product={product} />
            ))}
            {/* The bottom two centered if possible */}
            <div className="hidden lg:block lg:col-span-3">
              <div className="flex justify-center gap-8 w-full max-w-4xl mx-auto">
                <div className="w-1/2">
                   <ProductCard product={FOUNDATION_COLLECTION[3]} />
                </div>
                <div className="w-1/2">
                   <ProductCard product={FOUNDATION_COLLECTION[4]} />
                </div>
              </div>
            </div>
             <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-6 col-span-1 sm:col-span-2">
                <ProductCard product={FOUNDATION_COLLECTION[3]} />
                <ProductCard product={FOUNDATION_COLLECTION[4]} />
             </div>
          </div>
        </section>

        {/* 5. Sub Navigation Buttons */}
        <section className="flex flex-col md:flex-row justify-center items-center gap-4 py-8">
            <button className="w-full md:w-auto px-8 py-3.5 rounded-xl border border-secondary/20 bg-[#FDFBF7] text-secondary font-bold text-sm hover:bg-background transition-all shadow-sm">
              VIEW CONCRETE PANELS
            </button>
            <button className="w-full md:w-auto px-8 py-3.5 rounded-xl border border-secondary/20 bg-[#FDFBF7] text-secondary font-bold text-sm hover:bg-background transition-all shadow-sm">
              VIEW CUSTOM FIREPLACES
            </button>
            <button className="w-full md:w-auto px-8 py-3.5 rounded-xl border border-secondary/20 bg-[#FDFBF7] text-secondary font-bold text-sm hover:bg-background transition-all shadow-sm">
              VIEW OUTDOOR FIREPITS
            </button>
        </section>

        {/* 6. As Seen In Logos */}
        <section className="py-16 border-t border-b border-secondary/10 bg-[#FDFBF7] -mx-6 sm:-mx-8 lg:-mx-12 px-6 sm:px-8 lg:px-12">
           <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale">
              <div className="text-2xl font-serif font-bold text-secondary/60 tracking-tighter">AD</div>
              <div className="text-2xl font-serif italic text-secondary/60 tracking-tighter">WL</div>
              <div className="text-xl font-serif font-bold text-secondary/60 text-center leading-tight tracking-tight">ROSEWOOD<br/><span className="text-[10px] uppercase tracking-widest font-sans font-bold">Hotels & Resorts</span></div>
              <div className="text-3xl font-black text-secondary/60 tracking-tighter">HGTV</div>
              <div className="text-3xl font-serif font-bold text-secondary/60 uppercase tracking-tighter">Netflix</div>
              <div className="text-3xl font-serif font-bold text-secondary/60 uppercase tracking-tighter">VOGUE</div>
           </div>
        </section>

        {/* 7. Feature Highlight */}
        <section className="py-16 md:py-24 relative overflow-hidden bg-[#FDFBF7] rounded-[2.5rem] border border-secondary/10 shadow-xl px-8 md:px-16">
           <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 relative z-10">
              
              {/* Left Features */}
              <div className="w-full md:w-1/3 space-y-12 text-center md:text-right">
                 <div>
                    <h4 className="text-base font-bold text-secondary tracking-tight mb-2">Real-time Processing</h4>
                    <p className="text-sm text-secondary/70 max-w-xs ml-auto leading-relaxed">Our mantels effortlessly enhance any design style, a perfect fusion of aesthetics and adaptability. Compatible with any gas, wood or electric fireplace.</p>
                 </div>
                 <div>
                    <h4 className="text-base font-bold text-secondary tracking-tight mb-2">Finishes</h4>
                    <p className="text-sm text-secondary/70 max-w-xs ml-auto leading-relaxed">With three different finishes, our fireplace mantel seamlessly complements modern or traditional aesthetics, enhancing your design preferences.</p>
                 </div>
                 <div>
                    <h4 className="text-base font-bold text-secondary tracking-tight mb-2">Enterprise Security</h4>
                    <p className="text-sm text-secondary/70 max-w-xs ml-auto leading-relaxed">Your fireplace mantel is crated and shipped to you at your convenience so you can arrange a smooth installation.</p>
                 </div>
              </div>

              {/* Center Image */}
              <div className="w-full md:w-1/3 flex justify-center py-8">
                 <img 
                    src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                    alt="Anatomical Fireplace Reference"
                    className="max-w-[250px] md:max-w-full drop-shadow-2xl scale-125 rounded-3xl"
                  />
              </div>

              {/* Right Features */}
              <div className="w-full md:w-1/3 space-y-12 text-center md:text-left">
                 <div>
                    <h4 className="text-base font-bold text-secondary tracking-tight mb-2">Lightweight Concrete</h4>
                    <p className="text-sm text-secondary/70 max-w-xs mr-auto leading-relaxed">Sleek sophistication meets practicality with our lightweight concrete mantels-easy installation, durability, and chic design in one.</p>
                 </div>
                 <div>
                    <h4 className="text-base font-bold text-secondary tracking-tight mb-2">Easy Installation</h4>
                    <p className="text-sm text-secondary/70 max-w-xs mr-auto leading-relaxed">Upon receiving our carefully crated package, you can install the mantel, with basic DIY skills.</p>
                 </div>
                 <div>
                    <h4 className="text-base font-bold text-secondary tracking-tight mb-2">Advanced Analytics</h4>
                    <p className="text-sm text-secondary/70 max-w-xs mr-auto leading-relaxed">Our design team can customize your envisioned fireplace mantel, turning your ideas into the perfect centerpiece.</p>
                 </div>
              </div>

           </div>
        </section>

        {/* 8. Installation Video Section */}
        <section className="flex flex-col items-center max-w-5xl mx-auto">
           <h2 className="text-3xl md:text-5xl font-serif font-bold text-secondary text-center mb-6 tracking-tight uppercase">
            Fireplace Surround Installation
          </h2>
          <p className="text-center text-secondary/80 mb-8 leading-relaxed max-w-3xl text-base md:text-lg">
            DreamCast Concrete Fireplace Surrounds are designed to be easily installed in just a few steps. They can be handled by a range of people from carpenters, masons, tile setters, general contractors and home owners with the proper tools and some DIY skills. 
            <br/> Head over to our installation page for a run-down.
          </p>
          <button className="px-8 py-3.5 rounded-xl border border-secondary/20 bg-[#FDFBF7] text-secondary font-bold text-sm hover:bg-background transition-all shadow-sm mb-12">
              MANTEL INSTALLATION
          </button>

          <div className="w-full aspect-video bg-secondary/5 relative group cursor-pointer overflow-hidden rounded-[2rem] shadow-2xl border border-secondary/10 p-2">
            <div className="w-full h-full rounded-[1.5rem] overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Video Thumbnail"
                className="w-full h-full object-cover opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700" 
              />
              <div className="absolute inset-0 bg-secondary/30 flex flex-col items-center justify-center transition-all group-hover:bg-secondary/20">
                 <div className="w-20 h-14 bg-accent rounded-xl flex items-center justify-center mb-6 shadow-xl group-hover:bg-accent/90 group-hover:scale-105 transition-all">
                    <Play className="w-8 h-8 text-[#FDFBF7] fill-current ml-1" />
                 </div>
                 <h3 className="text-[#FDFBF7] text-3xl md:text-5xl font-serif font-bold tracking-tight drop-shadow-lg">
                   Finest Craftmanship
                 </h3>
                 <div className="absolute bottom-6 right-6 bg-secondary/80 px-4 py-2 rounded-lg text-[#FDFBF7] text-xs font-bold flex items-center backdrop-blur-md shadow-sm">
                   Watch on <Youtube className="w-4 h-4 ml-1.5" />
                 </div>
              </div>
              <div className="absolute top-6 left-6 flex items-center text-[#FDFBF7] drop-shadow-lg">
                 <div className="w-10 h-10 rounded-xl bg-[#FDFBF7]/20 backdrop-blur-md mr-4"></div>
                 <div className="text-sm font-bold tracking-tight">DreamCast Concrete Mantel Installation</div>
              </div>
            </div>
          </div>
        </section>

        {/* 9. Info Blocks */}
        
        {/* Info Block 1: Mantels */}
        <section className="flex flex-col md:flex-row items-center gap-12 lg:gap-24">
           <div className="flex-1 space-y-6">
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-secondary tracking-tight uppercase">Mantels</h2>
              <p className="text-secondary/80 leading-relaxed text-lg">
                We cast our standard models keeping the small details in mind, ensuring they will add beauty to your space. All of our concrete mantel pieces are cast hollow inside to reduce weight, making the installation process easier and for no extra reinforcement requirements for the wall or floor.
                <br/><br/>
                What is a mantel? The mantel by itself is a decorative concrete frame around the insert. Depending on the mantel design you choose your room acquires individual character and the experience of sitting by the fire is so much more enjoyable when the overall aesthetic sings to you.
              </p>
           </div>
           <div className="w-full md:w-1/3 flex flex-col items-center">
              <img 
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                alt="Mantel Catalog Cover" 
                className="w-56 rounded-2xl shadow-2xl mb-8 -rotate-3 border border-secondary/20"
              />
              <button className="px-8 py-3.5 rounded-xl border border-secondary/20 bg-[#FDFBF7] text-secondary font-bold text-sm hover:bg-background transition-all shadow-sm">
                DOWNLOAD
              </button>
           </div>
        </section>

        {/* Info Block 2: Color Palette */}
        <section className="relative py-16">
           <div className="flex flex-col lg:flex-row items-center">
              <div className="w-full lg:w-1/2 shrink-0">
                 <img 
                    src="https://images.unsplash.com/photo-1588523315750-630e26d2524a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Color Palette Samples" 
                    className="w-full h-auto aspect-[4/3] object-cover rounded-[2.5rem] border border-secondary/10 shadow-xl"
                 />
              </div>
              <div className="w-full lg:w-1/2 bg-[#FDFBF7] flex items-center p-8 md:p-12 lg:p-16 lg:-ml-12 relative z-10 shadow-2xl rounded-[2.5rem] border border-secondary/10 mt-8 lg:mt-0">
                 <div className="space-y-6 max-w-md">
                    <h2 className="text-3xl lg:text-4xl font-serif font-bold text-secondary tracking-tight uppercase">The Color Palette</h2>
                    <p className="text-secondary/80 leading-relaxed text-base">
                      Crafted with the intention of catering to the varied preferences and individual styles of our customers, our enduring and harmonious selection of finishes embodies our design ethos and unwavering dedication to unparalleled quality.
                    </p>
                    <button className="px-8 py-3.5 w-fit rounded-xl bg-secondary text-[#FDFBF7] font-bold text-sm hover:bg-secondary/90 transition-all shadow-md mt-4">
                      ORDER SAMPLES
                    </button>
                 </div>
              </div>
           </div>
        </section>

        {/* Info Block 3: Why Concrete */}
        <section className="flex flex-col items-center max-w-4xl mx-auto py-12 bg-[#FDFBF7] p-12 md:p-16 rounded-[2.5rem] border border-secondary/10 shadow-xl">
           <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary text-center mb-8 tracking-tight uppercase max-w-3xl leading-tight">
            Why is concrete the perfect material for a fireplace surround?
          </h2>
          <ul className="list-none space-y-6 text-base text-secondary/80 leading-relaxed mb-12 w-full max-w-3xl">
             <li className="flex gap-4">
               <div className="w-6 h-6 rounded-full bg-background flex items-center justify-center shrink-0 mt-1"><div className="w-2 h-2 rounded-full bg-primary"></div></div>
               <span><strong>Concrete is a non-combustible material</strong>, and is proven to stand high temperatures, which makes it a perfect option for fireplace surrounds (especially for gas and wood-burning inserts);</span>
             </li>
             <li className="flex gap-4">
               <div className="w-6 h-6 rounded-full bg-background flex items-center justify-center shrink-0 mt-1"><div className="w-2 h-2 rounded-full bg-primary"></div></div>
               <span><strong>Flexible in design.</strong> At the initial stage of casting, we can use different moulds to create unique designs for the mantel. Except for existing standard models, we also give freedom to our customers to develop their own style;</span>
             </li>
             <li className="flex gap-4">
               <div className="w-6 h-6 rounded-full bg-background flex items-center justify-center shrink-0 mt-1"><div className="w-2 h-2 rounded-full bg-primary"></div></div>
               <span><strong>Easy maintenance!</strong> DreamCast concrete is sealed at time of shipping, to repeal grease (fingerprints) and other grime. Although the material is integrally colored you can choose to paint your mantel years down the road if you want to do a renovation for a new look!</span>
             </li>
          </ul>
          <button className="px-10 py-4 rounded-xl border border-secondary/20 bg-[#FDFBF7] text-secondary font-bold text-sm hover:bg-background transition-all shadow-sm w-full sm:w-auto">
              BOOK MY FREE CONSULT
          </button>
        </section>

        {/* 10. Featured Project slider concept */}
        <section className="pt-16 pb-8 border-t border-secondary/10">
           <div className="text-center mb-12">
              <h3 className="text-xs font-bold tracking-widest text-secondary/50 uppercase border-b-2 border-secondary/20 inline-block pb-3">Discover Feature Projects</h3>
           </div>
           
           <div className="relative w-full max-w-6xl mx-auto">
              {/* Slider Content Wrapper */}
              <div className="flex flex-col md:flex-row relative z-10 w-full mb-12 group items-center">
                 {/* Left Text Block */}
                 <div className="w-full md:w-5/12 bg-[#FDFBF7] p-10 md:p-14 flex flex-col justify-center space-y-6 md:-mr-12 relative z-20 shadow-2xl rounded-[2.5rem] border border-secondary/10">
                    <span className="bg-background text-secondary/80 text-[11px] font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-lg w-fit">Featured Project</span>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-secondary uppercase">Courtney's Home</h2>
                    <h4 className="font-bold text-secondary/60 text-sm">Virginia Beach, Virginia</h4>
                    <p className="text-base text-secondary/80 leading-relaxed pb-4">
                      The Torino fireplace surround is featured in this beautiful fireplace makeover. In the living room, our fireplace mantel stands as a centerpiece, bringing a sense of warmth and coziness to the room.
                    </p>
                    <button className="w-fit px-8 py-3.5 rounded-xl border border-secondary/20 bg-[#FDFBF7] text-secondary font-bold text-sm hover:bg-background transition-all shadow-sm">
                      LEARN MORE
                    </button>
                 </div>
                 {/* Right Image Block */}
                 <div className="w-full md:w-7/12 aspect-[4/3] md:aspect-[3/2] overflow-hidden bg-background rounded-[2.5rem] shadow-xl border border-secondary/10 mt-8 md:mt-0">
                    <img 
                      src="https://images.unsplash.com/photo-1598928506311-c55dd580d5cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                      alt="Courtney's Home Feature" 
                      className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                    />
                 </div>
              </div>

              {/* Slider Controls Placeholder */}
              <div className="flex items-center justify-center space-x-8 text-secondary/50 mt-12 bg-[#FDFBF7] w-fit mx-auto px-6 py-3 rounded-full border border-secondary/10 shadow-sm">
                 <button className="hover:text-secondary transition flex items-center justify-center bg-background rounded-full w-8 h-8"><ChevronLeft className="w-4 h-4" /></button>
                 <span className="text-sm font-bold text-secondary tracking-tight">1 / 3</span>
                 <button className="hover:text-secondary transition flex items-center justify-center bg-background rounded-full w-8 h-8"><ChevronRight className="w-4 h-4" /></button>
              </div>
           </div>
        </section>

      </main>

      {/* 11. Footer */}
      <footer className="bg-secondary text-background/60 pt-24 pb-20 border-t border-secondary">
         <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            
            {/* Newsletter Column */}
            <div className="lg:col-span-2 space-y-6">
                <h3 className="text-base font-bold tracking-tight text-primary uppercase">Stay Connected</h3>
                <p className="text-sm text-background/60 max-w-sm">Subscribe for info on the latest products, sales and events!</p>
                <div className="flex w-full pt-4 max-w-md">
                   <input 
                      type="email" 
                      placeholder="Email address" 
                      className="bg-secondary/50 border border-background/20 rounded-lg p-3.5 w-full text-sm text-[#FDFBF7] placeholder-background/40 focus:outline-none focus:border-primary transition-colors focus:ring-1 focus:ring-primary shadow-inner"
                   />
                   <button className="bg-primary text-secondary rounded-lg px-8 py-3.5 text-sm font-bold hover:bg-primary/90 transition-all ml-3 shrink-0 shadow-lg shadow-primary/20">
                      SUBMIT
                   </button>
                </div>
            </div>

            {/* Logo & Address Column */}
            <div className="space-y-6">
                <h2 className="font-serif font-bold text-3xl tracking-tighter text-[#FDFBF7] flex items-center gap-3 mb-8">
                  <div className="w-8 h-8 rounded-lg bg-primary"></div>
                  DreamCast
                </h2>
                
                <button className="border border-background/20 bg-secondary/50 rounded-lg px-4 py-2.5 flex items-center space-x-3 text-sm hover:border-background/40 hover:bg-secondary/80 transition-all group text-background/70">
                   <span className="w-4 h-4 rounded-full border border-current flex items-center justify-center relative">
                     <span className="w-full h-[1px] bg-current absolute"></span>
                     <span className="h-full w-[1px] bg-current absolute"></span>
                   </span>
                   <span className="group-hover:text-[#FDFBF7] font-semibold">United States | $USD</span>
                </button>

                <address className="text-sm text-background/60 not-italic leading-loose pt-4">
                  2794 Peace Portal Dr,<br/>
                  Blaine, WA 98230, USA
                </address>
                <div className="text-sm font-semibold text-background/80">
                   Call <a href="tel:866-316-6502" className="text-primary hover:text-primary/80 transition">866-316-6502</a>
                </div>

                <div className="flex space-x-3 pt-6">
                   <a href="#" className="w-10 h-10 rounded-lg bg-secondary/50 border border-background/10 flex items-center justify-center hover:bg-primary hover:border-primary text-background/60 hover:text-secondary transition-all shadow-sm"><Youtube className="w-4 h-4" /></a>
                   <a href="#" className="w-10 h-10 rounded-lg bg-secondary/50 border border-background/10 flex items-center justify-center hover:bg-primary hover:border-primary text-background/60 hover:text-secondary transition-all shadow-sm font-extrabold text-sm" title="Pinterest">P</a>
                   <a href="#" className="w-10 h-10 rounded-lg bg-secondary/50 border border-background/10 flex items-center justify-center hover:bg-primary hover:border-primary text-background/60 hover:text-secondary transition-all shadow-sm"><Instagram className="w-4 h-4" /></a>
                   <a href="#" className="w-10 h-10 rounded-lg bg-secondary/50 border border-background/10 flex items-center justify-center hover:bg-primary hover:border-primary text-background/60 hover:text-secondary transition-all shadow-sm"><Facebook className="w-4 h-4" /></a>
                   <a href="#" className="w-10 h-10 rounded-lg bg-secondary/50 border border-background/10 flex items-center justify-center hover:bg-primary hover:border-primary text-background/60 hover:text-secondary transition-all shadow-sm font-extrabold text-sm" title="Houzz">h</a>
                   <a href="#" className="w-10 h-10 rounded-lg bg-secondary/50 border border-background/10 flex items-center justify-center hover:bg-primary hover:border-primary text-background/60 hover:text-secondary transition-all shadow-sm"><Linkedin className="w-4 h-4" /></a>
                </div>
                <p className="text-xs text-background/50 pt-2">*Exclusions apply</p>
            </div>

            {/* Links Columns Grid */}
             <div className="grid grid-cols-2 gap-8 text-sm">
                <div>
                   <h4 className="font-bold tracking-tight text-primary uppercase mb-5">Information</h4>
                   <ul className="space-y-3.5 text-background/70 font-medium">
                     <li><a href="#" className="hover:text-primary transition-colors">Billing & Returns</a></li>
                     <li><a href="#" className="hover:text-primary transition-colors">Shipping</a></li>
                     <li><a href="#" className="hover:text-primary transition-colors">Warranty</a></li>
                     <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                     <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
                     <li><a href="#" className="hover:text-primary transition-colors">Product Care</a></li>
                   </ul>
                </div>
                <div>
                   <h4 className="font-bold tracking-tight text-primary uppercase mb-5">Collections</h4>
                   <ul className="space-y-3.5 text-background/70 font-medium">
                     <li><a href="#" className="hover:text-primary transition-colors">Firepits</a></li>
                     <li><a href="#" className="hover:text-primary transition-colors">Firetables</a></li>
                     <li><a href="#" className="hover:text-primary transition-colors">Mantels</a></li>
                     <li><a href="#" className="hover:text-primary transition-colors">Custom</a></li>
                   </ul>

                   <h4 className="font-bold tracking-tight text-primary uppercase mt-8 mb-5">Trade</h4>
                   <ul className="space-y-3.5 text-background/70 font-medium">
                     <li><a href="#" className="hover:text-primary transition-colors">Trade Program</a></li>
                     <li><a href="#" className="hover:text-primary transition-colors">CAD Drawings</a></li>
                   </ul>
                </div>
             </div>

         </div>
         
         <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-16 pt-8 border-t border-background/10 text-sm font-medium text-background/50 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; 2025 DreamCast Design. All Rights Reserved.</p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-[#FDFBF7] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[#FDFBF7] transition-colors">Terms & Conditions</a>
            </div>
         </div>
      </footer>

      {/* 12. Bottom Sticky Sales Banner */}
      <div className="fixed bottom-0 left-0 w-full bg-accent border-t border-accent text-[#FDFBF7] text-center py-3 px-6 z-50 text-sm font-medium shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.3)]">
        <div className="flex items-center justify-center flex-wrap gap-2">
           <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse block"></span> Cherry Blossom Sale!</span>
           <span className="text-[#FDFBF7]/80">Free 4pcs Logset with fire pit. Value</span> <strong className="text-white">to $650</strong>. 
           <span className="text-[#FDFBF7]/80 ml-1">Use Code:</span> 
           <span className="font-extrabold text-secondary bg-primary px-2.5 py-1 rounded-md tracking-tight ml-1 shadow-sm">Cherryfire</span>
        </div>
      </div>

    </div>
  );
}
