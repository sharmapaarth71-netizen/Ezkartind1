import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  X, 
  Package, 
  ArrowLeft,
  Loader2,
  Image as ImageIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, getAllProducts, saveProduct, deleteProduct } from '../services/productService';

interface AdminDashboardProps {
  onBack: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBack }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    const data = await getAllProducts();
    setProducts(data);
    setLoading(false);
  };

  const handleSave = async () => {
    if (!editingProduct?.name || !editingProduct?.price || !editingProduct?.image) {
      alert('Please fill all required fields');
      return;
    }

    setIsSaving(true);
    try {
      const id = editingProduct.id || Date.now().toString();
      await saveProduct({
        id,
        name: editingProduct.name,
        price: Number(editingProduct.price),
        image: editingProduct.image,
        category: editingProduct.category || 'General'
      });
      setEditingProduct(null);
      await fetchProducts();
    } catch (error) {
      console.error(error);
      alert('Failed to save product');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    
    try {
      await deleteProduct(id);
      await fetchProducts();
    } catch (error) {
      console.error(error);
      alert('Failed to delete product');
    }
  };

  return (
    <div className="fixed inset-0 bg-[#050505] z-[200] flex flex-col font-sans overflow-hidden text-white">
      <header className="px-6 py-5 border-b border-white/5 flex items-center justify-between bg-black/50 backdrop-blur-xl shrink-0">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2.5 hover:bg-white/5 rounded-full transition-all"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h2 className="font-extrabold text-xl leading-none tracking-tight">Inventory Manager</h2>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Store Owner Portal</p>
          </div>
        </div>
        
        <button 
          onClick={() => setEditingProduct({})}
          className="bg-[#8CD954] text-black px-6 py-2.5 rounded-xl font-black text-sm flex items-center gap-2 hover:scale-105 active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4" strokeWidth={3} />
          Add Product
        </button>
      </header>

      <main className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
        {loading ? (
          <div className="h-full flex items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-[#8CD954]" />
          </div>
        ) : products.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-700">
            <Package className="w-20 h-20 mb-4 opacity-10" />
            <p className="font-bold">No products in catalog</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map(product => (
              <motion.div 
                key={product.id}
                layout
                className="bg-white/5 border border-white/10 rounded-[2rem] p-5 flex items-center gap-4 group"
              >
                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-900 shrink-0 border border-white/10">
                  <img src={product.image} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{product.category}</div>
                  <h4 className="font-extrabold text-lg truncate text-white leading-tight mb-1">{product.name}</h4>
                  <p className="font-black text-[#8CD954] tracking-tighter">₹{product.price.toFixed(2)}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <button 
                    onClick={() => setEditingProduct(product)}
                    className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-all"
                  >
                    <Edit3 className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => handleDelete(product.id)}
                    className="p-2 hover:bg-red-500/10 rounded-lg text-slate-600 hover:text-red-500 transition-all"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>

      <AnimatePresence>
        {editingProduct && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-[#111] border border-white/10 w-full max-w-lg rounded-[3rem] overflow-hidden shadow-2xl"
            >
              <div className="p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-black tracking-tighter">
                    {editingProduct.id ? 'Edit Product' : 'New Product'}
                  </h3>
                  <button onClick={() => setEditingProduct(null)} className="p-2 hover:bg-white/5 rounded-full">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1">Product Name</label>
                    <input 
                      type="text"
                      value={editingProduct.name || ''}
                      onChange={e => setEditingProduct({...editingProduct, name: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 font-bold focus:border-[#8CD954] outline-none transition-all"
                      placeholder="e.g. Fuji Apple"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1">Price (₹)</label>
                      <input 
                        type="number"
                        value={editingProduct.price || ''}
                        onChange={e => setEditingProduct({...editingProduct, price: Number(e.target.value)})}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 font-bold focus:border-[#8CD954] outline-none transition-all"
                        placeholder="0.00"
                        step="0.01"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1">Category</label>
                      <input 
                        type="text"
                        value={editingProduct.category || ''}
                        onChange={e => setEditingProduct({...editingProduct, category: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 font-bold focus:border-[#8CD954] outline-none transition-all"
                        placeholder="Fruit"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1">Image URL</label>
                    <div className="flex gap-3">
                      <input 
                        type="text"
                        value={editingProduct.image || ''}
                        onChange={e => setEditingProduct({...editingProduct, image: e.target.value})}
                        className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-4 font-bold focus:border-[#8CD954] outline-none transition-all"
                        placeholder="https://..."
                      />
                      {editingProduct.image && (
                        <div className="w-14 h-14 rounded-2xl overflow-hidden border border-white/10 shrink-0">
                          <img src={editingProduct.image} className="w-full h-full object-cover" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    onClick={handleSave}
                    disabled={isSaving}
                    className="w-full bg-[#8CD954] text-black py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50"
                  >
                    {isSaving ? (
                      <Loader2 className="w-6 h-6 animate-spin" />
                    ) : (
                      <>
                        <Save className="w-6 h-6" />
                        Save Product
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
