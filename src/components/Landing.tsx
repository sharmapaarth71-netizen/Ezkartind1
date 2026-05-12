import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingCart, 
  QrCode, 
  CreditCard, 
  CheckCircle2, 
  ArrowRight, 
  Zap, 
  Clock, 
  ShieldCheck,
  ChevronRight,
  Menu,
  X,
  Smartphone,
  Lock,
  LayoutDashboard,
  LogIn
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';

export default function Landing({ onStartDemo, onAdminClick, isAdmin }: { onStartDemo: () => void, onAdminClick: () => void, isAdmin: boolean }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setIsLoggingIn(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: <QrCode className="w-6 h-6 text-[#8CD954]" />,
      title: "Scan to Start",
      description: "Just scan the QR code on your cart to sync your session. No login required for guest checkout."
    },
    {
      icon: <Smartphone className="w-6 h-6 text-[#8CD954]" />,
      title: "Self-Scanning",
      description: "Use your phone camera to scan items as you put them in the cart. Real-time subtotal updates."
    },
    {
      icon: <CreditCard className="w-6 h-6 text-[#8CD954]" />,
      title: "Instant Pay",
      description: "Pay securely via UPI, Paytm, or Credit Card. All with just one tap."
    },
    {
      icon: <CheckCircle2 className="w-6 h-6 text-[#8CD954]" />,
      title: "Skip the Line",
      description: "Walk past the checkout counters and head straight to the exit. Digital receipt ready instantly."
    }
  ];

  return (
    <div className="min-h-screen bg-black font-sans text-white selection:bg-[#8CD954]/30">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md py-3 shadow-sm border-b border-white/5' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#8CD954] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(140,217,84,0.3)]">
              <ShoppingCart className="w-5 h-5 text-black" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">EZ Kart</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 font-medium text-sm">
            <a href="#how-it-works" className="text-slate-400 hover:text-[#8CD954] transition-colors">How it works</a>
            <a href="#features" className="text-slate-400 hover:text-[#8CD954] transition-colors">Features</a>
            
            {isAdmin ? (
              <button 
                onClick={onAdminClick}
                className="flex items-center gap-2 text-[#8CD954] font-black uppercase tracking-widest text-[10px] bg-[#8CD954]/10 px-4 py-2 rounded-lg border border-[#8CD954]/20 hover:bg-[#8CD954]/20 transition-all"
              >
                <LayoutDashboard className="w-3 h-3" />
                Store Dashboard
              </button>
            ) : (
              <button 
                onClick={handleLogin}
                disabled={isLoggingIn}
                className="text-slate-500 hover:text-white transition-colors flex items-center gap-2"
              >
                <Lock className="w-3 h-3" />
                Store Owner?
              </button>
            )}

            <button 
              onClick={onStartDemo}
              className="bg-[#8CD954] text-black px-6 py-2.5 rounded-full font-bold hover:bg-white transition-all shadow-lg active:scale-95"
            >
              Try Live Demo
            </button>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden flex items-center min-h-[90vh]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#8CD954]/10 blur-[150px] rounded-full animate-pulse"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-[#8CD954]/5 blur-[150px] rounded-full delay-1000 animate-pulse"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-[#8CD954] text-xs font-bold uppercase tracking-[0.2em] mb-8 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-[#8CD954] animate-ping"></span>
                Reinventing the checkout
              </div>
              <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter leading-[0.9] mb-8 text-gradient">
                No Lines. <br />
                <span className="text-[#8CD954]">Pure Speed.</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-400 mb-12 max-w-xl leading-relaxed font-medium">
                The most efficient shopping experience ever built. Scan, pay, and walk out. No wait, no friction, just EZ Kart.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <button 
                  onClick={onStartDemo}
                  className="w-full sm:w-auto bg-[#8CD954] text-black px-12 py-6 rounded-full font-extrabold text-xl hover:bg-white hover:scale-105 transition-all flex items-center justify-center gap-3 group shadow-[0_20px_50px_rgba(140,217,84,0.3)] active:scale-95"
                >
                  Start Demo
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </button>
                <div className="flex flex-col items-start gap-2">
                  <div className="flex -space-x-3 items-center">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-black bg-slate-900 overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?u=${i+10}`} alt="User" />
                      </div>
                    ))}
                  </div>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-widest whitespace-nowrap">Join 50k+ active shoppers</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative hidden lg:block"
            >
              <div className="glass-card p-2 p-8 brand-glow rotate-3 hover:rotate-0 transition-transform duration-700">
                <div className="bg-black/90 rounded-[1.5rem] p-6 aspect-[4/5.5] flex flex-col items-center justify-center gap-8 relative overflow-hidden group border border-white/5 shadow-inner">
                  <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
                    <div className="h-0.5 flex-1 bg-white/10 relative overflow-hidden">
                      <motion.div 
                        initial={{ x: '-100%' }}
                        animate={{ x: '100%' }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                        className="absolute inset-0 bg-[#8CD954]"
                      />
                    </div>
                    <div className="ml-4 text-[10px] font-black text-[#8CD954] uppercase tracking-widest">Scanning...</div>
                  </div>
                  
                  <div className="w-56 h-56 bg-white p-5 rounded-[2.5rem] shadow-[0_0_80px_rgba(140,217,84,0.3)] flex items-center justify-center border-4 border-[#8CD954]">
                    <QRCodeSVG 
                      value={window.location.href} 
                      size={180}
                      level="H"
                      includeMargin={false}
                    />
                  </div>
                  <div className="text-center space-y-3">
                    <h3 className="font-extrabold text-2xl text-white">Cart Ready</h3>
                    <p className="text-sm text-slate-500 px-10 leading-relaxed font-medium">Scan this code on your EZ Smart-Cart to begin your session.</p>
                  </div>
                  
                  {/* Floating Notification */}
                  <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -bottom-4 right-[-2.5rem] bg-white text-black p-5 rounded-[1.5rem] shadow-2xl flex items-center gap-4 border border-slate-100 z-20"
                  >
                    <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center">
                      <CheckCircle2 className="w-7 h-7 text-[#8CD954]" />
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">SUCCESS</div>
                      <div className="text-base font-extrabold">Paid ₹42.50</div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 border-y border-white/5 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all cursor-default">
            {['Walmart', 'Target', 'Tesco', 'Lidl', 'Aldi'].map((brand) => (
              <span key={brand} className="text-2xl font-black italic tracking-tighter">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 bg-black relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tighter text-gradient leading-none">High-Octane Features.</h2>
              <p className="text-slate-400 text-lg font-medium leading-relaxed">Built for efficiency, designed for delight. Every interaction is optimized to save you time.</p>
            </div>
            <div className="md:text-right">
              <button 
                onClick={onStartDemo}
                className="text-[#8CD954] font-black uppercase tracking-[0.2em] text-xs flex items-center gap-2 group ml-auto"
              >
                Explore all features
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -8 }}
                className="p-10 rounded-[2.5rem] bg-slate-900/40 hover:bg-slate-900 transition-all border border-white/5 hover:border-[#8CD954]/30 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#8CD954]/5 blur-[40px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="w-16 h-16 bg-black rounded-2xl border border-white/10 shadow-lg flex items-center justify-center mb-10 group-hover:scale-110 group-hover:border-[#8CD954]/20 transition-all">
                  {f.icon}
                </div>
                <h3 className="font-extrabold text-2xl mb-4 text-white tracking-tight">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed font-medium">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Architectural Split Section */}
      <section id="how-it-works" className="py-32 bg-[#050505] overflow-hidden border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-24 items-center">
            <div className="flex-1 space-y-16">
              <div className="space-y-6">
                <div className="text-[#8CD954] font-bold uppercase tracking-[0.3em] text-xs px-4 py-2 bg-[#8CD954]/5 rounded-full inline-block border border-[#8CD954]/10">The Protocol</div>
                <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-white leading-none">Four Steps to <br />Freedom.</h2>
              </div>
              
              <div className="grid gap-12 relative">
                <div className="absolute left-6 top-8 bottom-8 w-px bg-white/10"></div>
                {[
                  { n: "01", t: "Find an EZ Cart", d: "Locate any cart marked with the EZ Kart signature glow." },
                  { n: "02", t: "Instant Lifecycle Sync", d: "Scan the QR with your device. Authentication is zero-touch." },
                  { n: "03", t: "Edge-Scanning", d: "Add items instantly using your phone’s high-precision scan engine." },
                  { n: "04", t: "Quantum Payment", d: "One-tap UPI checkout. Walk through the smart-exit gate. Finished." }
                ].map((s, i) => (
                  <div key={i} className="flex gap-10 group relative z-10">
                    <div className="w-12 h-12 bg-black rounded-full border-2 border-slate-800 flex items-center justify-center font-black text-slate-500 group-hover:border-[#8CD954] group-hover:text-[#8CD954] transition-all duration-500 shrink-0 shadow-xl">
                      {s.n}
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-extrabold text-2xl text-white tracking-tight">{s.t}</h4>
                      <p className="text-slate-500 text-base leading-relaxed max-w-sm font-medium">{s.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex-1 relative w-full lg:w-auto">
              <div className="relative z-10">
                <div className="rounded-[4rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.8)] border border-white/5 relative group">
                  <img 
                    src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=1000&fit=crop" 
                    alt="Grocery Shopping" 
                    className="w-full h-full object-cover brightness-[0.4] grayscale-[0.3] group-hover:brightness-75 group-hover:grayscale-0 transition-all duration-1000 transform hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent"></div>
                  <div className="absolute bottom-12 left-12 right-12">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-[#8CD954] rounded-full flex items-center justify-center shadow-lg">
                        <ShieldCheck className="w-7 h-7 text-black" strokeWidth={2.5} />
                      </div>
                      <span className="font-extrabold text-white uppercase tracking-[0.2em] text-sm">Security Layer 7</span>
                    </div>
                    <p className="text-lg font-medium text-slate-300 leading-relaxed">Encrypted end-to-end. Your payment credentials never hit our servers. Private by design.</p>
                  </div>
                </div>
              </div>
              {/* Blur Accents */}
              <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#8CD954]/10 blur-[120px] rounded-full -z-10"></div>
              <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-500/5 blur-[120px] rounded-full -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-24 bg-black">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-slate-900 rounded-[3rem] p-10 md:p-20 text-center relative overflow-hidden group border border-white/5">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#8CD95410_0%,_transparent_70%)]"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">Ready to transform your grocery runs?</h2>
              <button 
                onClick={onStartDemo}
                className="bg-[#8CD954] text-black px-12 py-6 rounded-full font-black text-xl hover:bg-white transition-all transform hover:scale-105 active:scale-95 shadow-2xl shadow-[#8CD954]/20"
              >
                Scan My First Cart Now
              </button>
              <p className="text-slate-500 mt-8 text-sm font-medium">Free trial for first 5 retailers • No hardware costs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="py-12 border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-6 h-6 text-[#8CD954]" strokeWidth={3} />
            <span className="font-bold text-white">EZ Kart</span>
          </div>
          <p className="text-slate-500 text-xs">© 2026 EZ Kart Tech Solutions. All rights reserved.</p>
          <div className="flex gap-6 text-sm font-semibold text-slate-500">
            <a href="#" className="hover:text-[#8CD954]">Privacy</a>
            <a href="#" className="hover:text-[#8CD954]">Terms</a>
            <a href="#" className="hover:text-[#8CD954]">Connect</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
