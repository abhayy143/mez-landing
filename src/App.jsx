import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float } from '@react-three/drei';
import { ReactLenis } from '@studio-freight/react-lenis';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Smartphone, Bell, HeartHandshake, Check, Info, X, ChevronRight } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';


function cn(...inputs) {
  return twMerge(clsx(inputs));
}


const Blob = () => {
  const meshRef = useRef();
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
        meshRef.current.rotation.x = t * 0.1;
        meshRef.current.rotation.y = t * 0.15;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <Sphere args={[1, 100, 100]} scale={2.4} ref={meshRef}>
        <MeshDistortMaterial
          color="#4f46e5"
          attach="material"
          distort={0.4}
          speed={1.5}
          roughness={0.2}
          metalness={0.8}
          wireframe={true}
        />
      </Sphere>
    </Float>
  );
};



const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
      isScrolled ? "bg-mez-dark/70 backdrop-blur-xl border-white/10 py-4" : "bg-transparent py-6"
    )}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="text-2xl font-bold tracking-tighter flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center">
            <span className="text-white text-xs font-bold">M</span>
          </div>
          Mez
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          <a href="#founder" className="hover:text-white transition-colors">About Us</a>
        </div>
        <button className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors">
          Get Started
        </button>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-20">
      
      <div className="absolute inset-0 z-0 opacity-40">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <Blob />
        </Canvas>
      </div>
      
 
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-xs tracking-widest uppercase mb-6 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            Live in Guwahati
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 leading-tight">
            Stop Shouting <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">in the Kitchen.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            The complete digital ordering system for cafes that want to move fast. 
            Replace paper menus with a QR system that <span className="text-white font-medium">actually works</span>.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-12">
            <button className="group relative px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-semibold overflow-hidden transition-all shadow-[0_0_40px_-10px_rgba(79,70,229,0.5)]">
              <span className="relative z-10 flex items-center gap-2">
                Start 30-Day Free Pilot <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <button className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-full font-semibold hover:bg-white/10 transition-colors">
              See How It Works
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500" /> No Credit Card Required</span>
            <span className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500" /> Setup in 24 Hours</span>
          </div>
        </motion.div>
      </div>

     
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
};

const Features = () => {
  const cards = [
    {
      icon: <Smartphone className="w-8 h-8 text-indigo-400" />,
      title: "No App Download",
      desc: "Customers scan and order instantly. No friction, no play store, just food."
    },
    {
      icon: <Bell className="w-8 h-8 text-purple-400" />,
      title: 'Kitchen "Ping" Alert',
      desc: "The tablet screams when an order comes in. You will never miss an order in a noisy kitchen again."
    },
    {
      icon: <HeartHandshake className="w-8 h-8 text-pink-400" />,
      title: "Local Support",
      desc: "We are based in Guwahati. If something breaks, we come to your restaurant to fix it."
    }
  ];

  return (
    <section id="features" className="py-32 bg-mez-dark relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Why Guwahati's Best <br/> Cafes Choose Mez</h2>
          <p className="text-gray-400 max-w-xl mx-auto">We don't just digitize your menu. We fix the chaos between your tables and your kitchen.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-colors group"
            >
              <div className="bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{card.title}</h3>
              <p className="text-gray-400 leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  return (
    <section id="pricing" className="py-32 bg-black relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-black to-black pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-gray-400">No hidden commissions. No per-order fees. Just a flat monthly rate.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
         
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 flex flex-col">
            <h3 className="text-2xl font-bold mb-2">Mez Core</h3>
            <p className="text-gray-400 text-sm mb-6">For cafes that just want a digital menu.</p>
            <div className="flex items-end gap-1 mb-8">
              <span className="text-4xl font-bold">₹499</span>
              <span className="text-gray-500 mb-1">/month</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3 text-gray-300"><Check className="w-5 h-5 text-indigo-500"/> Digital QR Menu</li>
              <li className="flex items-center gap-3 text-gray-300"><Check className="w-5 h-5 text-indigo-500"/> "Sold Out" Toggle</li>
              <li className="flex items-center gap-3 text-gray-300"><Check className="w-5 h-5 text-indigo-500"/> Easy Category Management</li>
            </ul>
            <button className="w-full py-4 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition-colors">
              Get Mez Core
            </button>
          </div>

         
          <div className="p-8 rounded-3xl bg-indigo-900/10 border border-indigo-500/50 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">
              Most Popular
            </div>
            
            <h3 className="text-2xl font-bold mb-2 text-indigo-400">Mez Pro</h3>
            <p className="text-gray-400 text-sm mb-6">Full automation for busy kitchens.</p>
            <div className="flex items-end gap-2 mb-8">
              <span className="text-lg text-gray-500 line-through decoration-red-500">₹1,500</span>
              <span className="text-4xl font-bold text-white">₹799</span>
              <span className="text-gray-500 mb-1">/month</span>
            </div>
            
            <div className="inline-block bg-green-500/10 text-green-400 text-xs font-bold px-2 py-1 rounded mb-6 w-fit">
              Launch Partner Offer
            </div>

            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3 text-white font-medium"><Check className="w-5 h-5 text-indigo-400"/> Everything in Core</li>
              <li className="flex items-center gap-3 text-gray-300"><Check className="w-5 h-5 text-indigo-500"/> Live Kitchen Alerts (Audio)</li>
              <li className="flex items-center gap-3 text-gray-300"><Check className="w-5 h-5 text-indigo-500"/> Real-Time Order Tracking</li>
              <li className="flex items-center gap-3 text-gray-300"><Check className="w-5 h-5 text-indigo-500"/> Daily Auto-Archiving</li>
            </ul>
            <button className="w-full py-4 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/20">
              Start 30-Day Free Pilot
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const FounderNote = () => {
  return (
    <section id="founder" className="py-24 bg-mez-dark border-t border-white/5">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-orange-400 to-red-500 p-[2px] mb-8">
          <div className="w-full h-full rounded-full bg-gray-900 overflow-hidden flex items-center justify-center">
            <span className="text-2xl">👨‍💻</span>
          </div>
        </div>
        
        <h2 className="text-3xl font-bold mb-8">Built in Assam, For Assam.</h2>
        
        <blockquote className="text-xl md:text-2xl text-gray-300 italic mb-8 leading-relaxed font-light">
          "I built Mez right here in Guwahati because I was tired of seeing local restaurant owners lose 30% of their hard-earned money to big delivery apps. My goal isn't to be a billion-dollar company; it's to help you run a smoother, more profitable shift."
        </blockquote>
        
        <div className="mb-12">
          <div className="font-bold text-white">Abhay Chetry</div>
          <div className="text-indigo-400 text-sm">Founder, Mez</div>
        </div>

        <div className="p-8 rounded-3xl bg-indigo-600/10 border border-indigo-500/20">
          <h3 className="text-2xl font-bold mb-4">Ready to Fix Your Service Speed?</h3>
          <p className="text-gray-400 mb-8">Join the "Launch Partner" program and use the full Mez Pro system for 30 days. No cost. No risk.</p>
          <button className="px-10 py-4 bg-indigo-600 text-white rounded-full font-bold hover:scale-105 transition-transform">
            Claim Your Free Trial
          </button>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/10 bg-black text-center relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 text-gray-600 text-sm">
        <div className="flex justify-center gap-6 mb-8">
            <a href="#" className="hover:text-white transition-colors">Features</a>
            <a href="#" className="hover:text-white transition-colors">Pricing</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
        © {new Date().getFullYear()} Mez Technology. Made with ❤️ in Assam.
      </div>
    </footer>
  );
};

function App() {
  return (
    <ReactLenis root>
      <div className="min-h-screen bg-mez-dark text-white font-sans selection:bg-indigo-500 selection:text-white">
        <div className="noise-overlay"></div>
        <Navbar />
        <main>
          <Hero />
          <Features />
          <Pricing />
          <FounderNote />
        </main>
        <Footer />
      </div>
    </ReactLenis>
  );
}

export default App;