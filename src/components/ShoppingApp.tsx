import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingCart, 
  ChevronLeft, 
  Plus, 
  Minus, 
  Trash2, 
  QrCode, 
  X, 
  Camera,
  Search,
  ChevronRight,
  CreditCard,
  CheckCircle2,
  Package,
  Zap,
  ArrowRight,
  Smartphone,
  ShieldCheck
} from 'lucide-react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { MOCK_PRODUCTS } from '../constants/products';
import { Product, getAllProducts } from '../services/productService';

interface CartItem extends Product {
  quantity: number;
}

export default function ShoppingApp({ onExit }: { onExit: () => void }) {
  const [view, setView] = useState<'scan' | 'cart' | 'checkout' | 'success'>('scan');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [scannerActive, setScannerActive] = useState(false);
  const [lastScanned, setLastScanned] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getAllProducts();
      // If DB is empty, fallback to mock for demo purposes (optional)
      setProducts(data.length > 0 ? data : MOCK_PRODUCTS);
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let scanner: Html5QrcodeScanner | null = null;
    if (scannerActive) {
      scanner = new Html5QrcodeScanner(
        "qr-reader",
        { fps: 10, qrbox: { width: 250, height: 250 } },
        /* verbose= */ false
      );
      scanner.render((decodedText) => {
        // Find product by ID or Name (simulation)
        const product = products.find(p => p.id === decodedText || decodedText.toLowerCase().includes(p.name.toLowerCase()));
        if (product) {
          handleAddItem(product);
          setLastScanned(product);
          setTimeout(() => setLastScanned(null), 3000);
        }
      }, (error) => {
        // error handling
      });
    }

    return () => {
      if (scanner) {
        scanner.clear().catch(e => console.error("Failed to clear scanner", e));
      }
    };
  }, [scannerActive]);

  const handleAddItem = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const nextQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: nextQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="fixed inset-0 bg-[#050505] z-[100] flex flex-col font-sans overflow-hidden text-white selection:bg-[#8CD954]/20">
      {/* Header */}
      <header className="px-6 py-5 border-b border-white/5 flex items-center justify-between bg-black/50 backdrop-blur-xl shrink-0 z-20">
        <div className="flex items-center gap-4">
          <button 
            onClick={onExit}
            className="p-2.5 hover:bg-white/5 rounded-full transition-all active:scale-90"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex flex-col">
            <span className="font-extrabold text-xl leading-none tracking-tight">EZ Kart</span>
            <div className="flex items-center gap-1.5 mt-1">
              <div className="w-1.5 h-1.5 rounded-full bg-[#8CD954] animate-pulse"></div>
              <span className="text-[10px] text-[#8CD954] font-black uppercase tracking-[0.2em] leading-none">Session Live</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-2xl flex items-center gap-2 backdrop-blur-sm">
            <Package className="w-4 h-4 text-[#8CD954]" />
            <span className="text-xs font-black tracking-tight">{cartItemCount}</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative bg-[#050505] no-scrollbar">
        <AnimatePresence mode="wait">
          {view === 'scan' && (
            <motion.div 
              key="scan-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-6 h-full flex flex-col"
            >
              <div className="space-y-3 mb-10 text-center pt-8">
                <h2 className="text-4xl font-extrabold tracking-tighter">Capture Barcode</h2>
                <p className="text-slate-500 text-base font-medium">Position the item within the frame</p>
              </div>

              <div className="relative aspect-square w-full max-w-sm mx-auto bg-black rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(140,217,84,0.1)] border-2 border-white/5 group">
                {!scannerActive ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white/20 space-y-6">
                    <div className="w-24 h-24 border-2 border-dashed border-white/10 rounded-[2rem] flex items-center justify-center group-hover:border-[#8CD954]/20 transition-colors">
                      <Camera className="w-12 h-12" />
                    </div>
                    <button 
                      onClick={() => setScannerActive(true)}
                      className="bg-[#8CD954] text-black px-10 py-4 rounded-full font-black text-sm shadow-2xl hover:scale-105 active:scale-95 transition-all brand-glow"
                    >
                      Activate Camera
                    </button>
                    <p className="text-[10px] uppercase font-black tracking-[0.3em] opacity-40">Privacy Enabled</p>
                  </div>
                ) : (
                  <div id="qr-reader" className="h-full w-full grayscale opacity-80 brightness-110 contrast-125"></div>
                )}
                
                {/* Scanner Overlay UI */}
                <div className="absolute inset-0 pointer-events-none">
                  {/* Subtle Gradient Overlays */}
                  <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/60"></div>
                  <div className="absolute inset-0 bg-linear-to-r from-black/60 via-transparent to-black/60"></div>

                  <div className="absolute inset-[40px] border border-white/10 rounded-2xl overflow-hidden">
                    <motion.div 
                      animate={{ top: ['0%', '100%'] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                      className="absolute left-0 right-0 h-[2px] bg-[#8CD954] shadow-[0_0_20px_#8CD954] z-10"
                    />
                    
                    {/* Corner accents */}
                    <div className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-[#8CD954]/60"></div>
                    <div className="absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 border-[#8CD954]/60"></div>
                    <div className="absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 border-[#8CD954]/60"></div>
                    <div className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-[#8CD954]/60"></div>
                  </div>
                </div>

                {/* Scanned Notification */}
                <AnimatePresence>
                  {lastScanned && (
                    <motion.div 
                      initial={{ y: 20, opacity: 0, scale: 0.95 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      exit={{ y: 20, opacity: 0, scale: 0.95 }}
                      className="absolute bottom-6 left-6 right-6 bg-black/90 border border-[#8CD954]/30 backdrop-blur-xl p-4 rounded-3xl flex items-center gap-4 shadow-2xl z-30"
                    >
                      <div className="w-14 h-14 rounded-2xl overflow-hidden shrink-0 border border-white/10">
                        <img src={lastScanned.image} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 truncate">
                        <div className="text-[10px] font-black text-[#8CD954] uppercase tracking-[0.2em] mb-0.5">Scanned</div>
                        <div className="text-base font-extrabold truncate text-white tracking-tight">{lastScanned.name}</div>
                      </div>
                      <div className="text-lg font-black text-[#8CD954]">₹{lastScanned.price.toFixed(2)}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Quick Add simulation */}
              <div className="mt-auto pb-12">
                <div className="text-center">
                  <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] mb-6">Popular items</p>
                  <div className="flex gap-5 overflow-x-auto pb-4 no-scrollbar px-2">
                    {products.map(p => (
                      <button 
                        key={p.id}
                        onClick={() => handleAddItem(p)}
                        className="shrink-0 flex flex-col items-center gap-3 transition-opacity active:opacity-50"
                      >
                        <div className="w-20 h-20 rounded-[2rem] overflow-hidden bg-slate-900 border border-white/5 shadow-lg hover:border-[#8CD954]/40 transition-all active:scale-90">
                          <img src={p.image} className="w-full h-full object-cover" />
                        </div>
                        <div className="text-[10px] font-bold text-slate-400 group-hover:text-white truncate w-16">{p.name}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'cart' && (
            <motion.div 
              key="cart-view"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="p-6 pb-32"
            >
              <div className="flex items-end justify-between mb-8">
                <div>
                  <div className="text-[#8CD954] font-black uppercase tracking-[0.2em] text-[10px] mb-1">Items in basket</div>
                  <h2 className="text-4xl font-extrabold tracking-tighter">My Cart</h2>
                </div>
                <div className="text-right">
                  <div className="text-slate-500 font-bold text-xs uppercase tracking-widest mb-1">Total Value</div>
                  <div className="text-2xl font-black">₹{cartTotal.toFixed(2)}</div>
                </div>
              </div>
              
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-32 text-slate-800">
                  <div className="w-24 h-24 bg-white/5 rounded-[2.5rem] flex items-center justify-center mb-6">
                    <ShoppingCart className="w-10 h-10 opacity-20" />
                  </div>
                  <p className="font-extrabold text-xl tracking-tight">Basket Empty</p>
                  <p className="text-sm font-medium mt-2 text-slate-600">Items you scan will appear here</p>
                  <button 
                    onClick={() => setView('scan')}
                    className="mt-8 bg-white/5 text-slate-400 px-8 py-3 rounded-full font-bold text-sm border border-white/10 hover:border-[#8CD954]/40 transition-all"
                  >
                    Start scanning
                  </button>
                </div>
              ) : (
                <div className="grid gap-4">
                  {cart.map(item => (
                    <motion.div 
                      key={item.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-white/5 backdrop-blur-md p-5 rounded-[2.5rem] flex items-center gap-5 border border-white/5 group relative overflow-hidden"
                    >
                      <div className="w-20 h-20 rounded-[1.5rem] overflow-hidden shrink-0 border border-white/5">
                        <img src={item.image} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-none mb-1">Premium Quality</div>
                        <h4 className="font-extrabold text-lg truncate text-white leading-tight mb-3 tracking-tight">{item.name}</h4>
                        
                        <div className="flex items-center gap-4">
                          <div className="flex items-center bg-black/40 rounded-xl p-1 border border-white/5">
                            <button 
                              onClick={() => updateQuantity(item.id, -1)}
                              className="p-1.5 rounded-lg hover:bg-white/5 transition-colors text-slate-400"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="font-black text-sm w-8 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, 1)}
                              className="p-1.5 rounded-lg hover:bg-white/5 transition-colors text-slate-400"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-5">
                        <span className="font-black text-xl tracking-tighter text-[#8CD954]">₹{(item.price * item.quantity).toFixed(2)}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, -item.quantity)}
                          className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center text-red-500/40 hover:text-red-500 hover:bg-red-500/20 transition-all active:scale-90"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {view === 'checkout' && (
            <motion.div 
              key="checkout-view"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="p-6 space-y-10"
            >
              <div className="text-center space-y-3 py-8">
                <div className="text-[#8CD954] font-black uppercase tracking-[0.4em] text-[10px]">Secure Gateway</div>
                <h2 className="text-5xl font-extrabold tracking-tighter">Ready?</h2>
                <p className="text-slate-500 font-medium">Verify your basket and proceed to pay</p>
              </div>

              <div className="space-y-4">
                <button className="w-full bg-[#8CD954] text-black p-8 rounded-[2.5rem] flex items-center justify-between group shadow-2xl transition-all active:scale-95 leading-none brand-glow">
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center shadow-lg">
                      <Smartphone className="w-8 h-8 fill-[#8CD954] text-[#8CD954]" />
                    </div>
                    <div className="text-left">
                      <div className="text-[10px] font-black text-black/50 uppercase tracking-[0.3em] mb-1">Express Bio-Pay</div>
                      <div className="text-2xl font-black tracking-tight">UPI (GPay / PhonePe)</div>
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full border-2 border-black/10 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                    <ChevronRight className="w-6 h-6" />
                  </div>
                </button>

                <button 
                  onClick={() => setView('success')}
                  className="w-full bg-white/5 border border-white/10 p-8 rounded-[2.5rem] flex items-center justify-between group shadow-xl transition-all active:scale-95 leading-none backdrop-blur-sm"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-black/40 rounded-2xl flex items-center justify-center border border-white/5">
                      <CreditCard className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-left">
                      <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-1">Legacy Gateway</div>
                      <div className="text-2xl font-black text-white tracking-tight">Credit Card</div>
                    </div>
                  </div>
                  <ChevronRight className="w-6 h-6 text-slate-500 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              <div className="glass-card p-10 space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-bold uppercase tracking-widest text-xs">Basket Subtotal</span>
                  <span className="text-white font-extrabold text-lg">₹{cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-bold uppercase tracking-widest text-xs">Protocol Fee</span>
                  <span className="text-[#8CD954] font-extrabold text-lg">FREE</span>
                </div>
                <div className="h-px bg-white/10"></div>
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-slate-500 font-black uppercase tracking-widest text-[10px] mb-1">Amount Due</div>
                    <span className="text-4xl font-black text-[#8CD954] tracking-tighter">₹{cartTotal.toFixed(2)}</span>
                  </div>
                  <ShieldCheck className="w-8 h-8 text-white/20 mb-1" />
                </div>
              </div>
            </motion.div>
          )}

          {view === 'success' && (
            <motion.div 
              key="success-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-full flex flex-col items-center justify-center p-8 text-center"
            >
              <div className="relative mb-16">
                <motion.div 
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className="w-40 h-40 bg-[#8CD954] rounded-[3rem] flex items-center justify-center shadow-[0_40px_80px_rgba(140,217,84,0.4)] relative z-10"
                >
                  <CheckCircle2 className="w-20 h-20 text-black" strokeWidth={3} />
                </motion.div>
                <div className="absolute inset-[-20px] border border-[#8CD954]/20 rounded-[4rem] animate-[ping_3s_ease-out_infinite]"></div>
                <div className="absolute inset-[-40px] border border-[#8CD954]/10 rounded-[5rem] animate-[ping_4s_ease-out_infinite] delay-500"></div>
              </div>

              <div className="space-y-4 mb-16 px-4">
                <div className="text-[#8CD954] font-black uppercase tracking-[0.5em] text-xs">Clearance Approved</div>
                <h2 className="text-5xl font-extrabold tracking-tighter text-white leading-none">Quantum Paid.</h2>
                <p className="text-slate-500 text-lg font-medium leading-relaxed">Your digital ledger is updated. You may now proceed directly to the smart-exit gate.</p>
              </div>

              <div className="w-full glass-card p-10 space-y-8 relative overflow-hidden group">
                <div className="absolute inset-0 bg-linear-to-b from-white/5 to-transparent"></div>
                <div className="w-56 h-56 bg-white mx-auto p-6 rounded-[3rem] shadow-2xl flex items-center justify-center relative z-10 group-hover:scale-105 transition-transform duration-500">
                  <QrCode className="w-full h-full text-black" strokeWidth={1} />
                </div>
                <div className="space-y-2 relative z-10">
                  <div className="text-[10px] font-black text-slate-500 tracking-[0.4em] uppercase">Auth Exit Token</div>
                  <div className="text-xs font-mono text-slate-600">ID: EX-8921-QK-2026</div>
                </div>
              </div>

              <button 
                onClick={onExit}
                className="mt-12 w-full bg-white text-black py-6 rounded-full font-black text-xl shadow-2xl hover:bg-[#8CD954] active:scale-95 transition-all"
              >
                Seal Session
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Improved Bottom Navigation */}
      {view !== 'success' && (
        <nav className="bg-black/80 backdrop-blur-2xl px-8 pt-5 pb-10 border-t border-white/10 flex items-center justify-between z-30 shrink-0">
          <button 
            onClick={() => setView('scan')}
            className={`flex flex-col items-center gap-2 group transition-all ${view === 'scan' ? 'text-[#8CD954]' : 'text-slate-600'}`}
          >
            <div className={`p-3 rounded-2xl transition-all ${view === 'scan' ? 'bg-[#8CD954]/10 shadow-[inner_0_0_10px_rgba(140,217,84,0.2)] scale-110' : 'hover:bg-white/5 group-active:scale-90'}`}>
              <QrCode className="w-6 h-6" />
            </div>
            <span className="text-[9px] font-black uppercase tracking-[0.2em]">Scanner</span>
          </button>

          <div className="relative">
            <button 
              onClick={() => setView('cart')}
              className={`flex flex-col items-center gap-2 group transition-all ${view === 'cart' ? 'text-[#8CD954]' : 'text-slate-600'}`}
            >
              <div className={`p-3 rounded-2xl transition-all ${view === 'cart' ? 'bg-[#8CD954]/10 shadow-[inner_0_0_10px_rgba(140,217,84,0.2)] scale-110' : 'hover:bg-white/5 group-active:scale-90'}`}>
                <ShoppingCart className="w-6 h-6" />
              </div>
              <span className="text-[9px] font-black uppercase tracking-[0.2em]">Basket</span>
            </button>
            {cartItemCount > 0 && (
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-6 h-6 bg-[#8CD954] text-black text-[10px] font-black rounded-full flex items-center justify-center border-[3px] border-black shadow-lg"
              >
                {cartItemCount}
              </motion.div>
            )}
          </div>

          <button 
            disabled={cart.length === 0}
            onClick={() => setView('checkout')}
            className={`px-10 py-4 rounded-full font-black transition-all shadow-xl flex items-center gap-3 group overflow-hidden relative ${cart.length > 0 ? 'bg-white text-black hover:bg-[#8CD954] active:scale-95' : 'bg-white/5 text-slate-700 cursor-not-allowed border border-white/5'}`}
          >
            <span className="relative z-10 flex items-center gap-3">
              Pay
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            {cart.length > 0 && (
              <motion.div 
                className="absolute inset-0 bg-[#8CD954] opacity-0 group-hover:opacity-100 transition-opacity"
                layoutId="btn-bg"
              />
            )}
          </button>
        </nav>
      )}
    </div>
  );
}
