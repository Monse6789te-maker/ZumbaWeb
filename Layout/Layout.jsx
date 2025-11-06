import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ShoppingBag, Menu, X, Sparkles, Home, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CartProvider, useCart } from "./components/cart/CartContext";
import CartDrawer from "./components/cart/CartDrawer";

function LayoutContent({ children, currentPageName }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { getCartCount, openCart } = useCart();

  const navItems = [
    { name: "Inicio", url: createPageUrl("Home"), icon: Home },
    { name: "Tienda", url: createPageUrl("Shop"), icon: Store },
  ];

  return (
    <div className="min-h-screen relative">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;900&display=swap');
        
        * {
          font-family: 'Poppins', sans-serif;
        }
        
        body {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
          background-attachment: fixed;
        }
        
        .glass {
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.25);
        }
        
        .glass-strong {
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.35);
        }
        
        .neo-brutal-btn {
          border: 3px solid #000;
          box-shadow: 5px 5px 0px #000;
          transition: all 0.15s ease;
        }
        
        .neo-brutal-btn:hover {
          transform: translate(2px, 2px);
          box-shadow: 3px 3px 0px #000;
        }
        
        .neo-brutal-btn:active {
          transform: translate(5px, 5px);
          box-shadow: 0px 0px 0px #000;
        }
      `}</style>

      {/* Cart Drawer */}
      <CartDrawer />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 glass-strong shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to={createPageUrl("Home")} className="flex items-center gap-3 group">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-xl flex items-center justify-center neo-brutal-btn shadow-2xl group-hover:rotate-12 transition-transform duration-300">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <span className="text-2xl font-black text-white hidden sm:block drop-shadow-lg group-hover:text-cyan-200 transition-colors">
                ZUMBA QUEEN
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-3">
              {navItems.map((item) => (
                <Link key={item.name} to={item.url}>
                  <Button
                    variant="ghost"
                    className={`text-white hover:bg-white/30 transition-all font-bold text-base drop-shadow-md hover:scale-105 ${
                      location.pathname === item.url ? 'bg-white/40 scale-105' : ''
                    }`}
                  >
                    <item.icon className="w-5 h-5 mr-2" />
                    {item.name}
                  </Button>
                </Link>
              ))}
            </nav>

            {/* Cart Icon */}
            <div className="flex items-center gap-4">
              <Button 
                onClick={openCart}
                className="neo-brutal-btn bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold shadow-2xl hover:scale-110 transition-all duration-300 relative group"
              >
                <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 rounded transition-opacity" />
                <ShoppingBag className="w-5 h-5 relative z-10" />
                {getCartCount() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-cyan-400 text-black text-xs font-black min-w-[24px] h-6 rounded-full flex items-center justify-center neo-brutal-btn border-2 px-1 animate-pulse">
                    {getCartCount()}
                  </span>
                )}
              </Button>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                className="md:hidden text-white hover:bg-white/30"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden glass-strong border-t border-white/30">
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <Link key={item.name} to={item.url} onClick={() => setMobileMenuOpen(false)}>
                  <Button
                    variant="ghost"
                    className={`w-full justify-start text-white hover:bg-white/30 font-bold drop-shadow-md ${
                      location.pathname === item.url ? 'bg-white/40' : ''
                    }`}
                  >
                    <item.icon className="w-5 h-5 mr-2" />
                    {item.name}
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="glass-strong border-t-2 border-white/30 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-white font-black text-2xl mb-4 flex items-center gap-2 drop-shadow-lg">
                <Sparkles className="w-6 h-6 text-cyan-300" />
                ZUMBA QUEEN
              </h3>
              <p className="text-white/95 text-base leading-relaxed" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}>
                La mejor ropa deportiva para tus sesiones de Zumba y fitness. 
                Calidad, estilo y comodidad en cada movimiento.
              </p>
            </div>
            <div>
              <h3 className="text-white font-black text-xl mb-4 drop-shadow-lg">Enlaces Rápidos</h3>
              <ul className="space-y-3">
                <li>
                  <Link to={createPageUrl("Home")} className="text-white/95 hover:text-cyan-200 transition-colors text-base font-semibold drop-shadow-md hover:drop-shadow-lg">
                    → Inicio
                  </Link>
                </li>
                <li>
                  <Link to={createPageUrl("Shop")} className="text-white/95 hover:text-cyan-200 transition-colors text-base font-semibold drop-shadow-md hover:drop-shadow-lg">
                    → Tienda
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-black text-xl mb-4 drop-shadow-lg">Contacto</h3>
              <p className="text-white/95 text-base leading-relaxed" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}>
                📧 Email: info@zumbaqueen.com<br />
                📱 Tel: +1 (555) 123-4567
              </p>
            </div>
          </div>
          <div className="border-t-2 border-white/30 mt-8 pt-8 text-center text-white/95 font-semibold" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}>
            <p>&copy; 2025 Zumba Queen. Todos los derechos reservados. 💜</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function Layout({ children, currentPageName }) {
  return (
    <CartProvider>
      <LayoutContent children={children} currentPageName={currentPageName} />
    </CartProvider>
  );
}