/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Landing from './components/Landing.tsx';
import ShoppingApp from './components/ShoppingApp.tsx';
import { AdminDashboard } from './components/AdminDashboard.tsx';
import { AnimatePresence, motion } from 'motion/react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './lib/firebase';
import { checkIfAdmin } from './services/productService';

export default function App() {
  const [showDemo, setShowDemo] = useState(false);
  const [view, setView] = useState<'landing' | 'shopping' | 'admin'>('landing');
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        const adminStatus = await checkIfAdmin(user.uid, user.email);
        setIsAdmin(adminStatus);
      } else {
        setIsAdmin(false);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="antialiased text-slate-900 bg-white min-h-screen">
      <AnimatePresence mode="wait">
        {view === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
          >
            <Landing 
              onStartDemo={() => setView('shopping')} 
              onAdminClick={() => setView('admin')}
              isAdmin={isAdmin}
            />
          </motion.div>
        )}
        
        {view === 'shopping' && (
          <motion.div
            key="app"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            <ShoppingApp onExit={() => setView('landing')} />
          </motion.div>
        )}

        {view === 'admin' && (
          <motion.div
            key="admin"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            <AdminDashboard onBack={() => setView('landing')} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

