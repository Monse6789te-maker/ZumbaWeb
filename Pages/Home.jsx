import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Heart, Star, Sparkles, Shirt, Music } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import ProductCard from "../components/shop/ProductCard";

export default function Home() {
  const { data: featuredProducts, isLoading } = useQuery({
    queryKey: ['featured-products'],
    queryFn: () => base44.entities.Product.filter({ featured: true }, '-created_date', 3),
    initialData: [],
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden px-4 py-12">
        {/* Decorative background layer */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/30 via-transparent to-black/20" />
        
        {/* Animated geometric patterns */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 border-4 border-white rounded-full animate-pulse" />
          <div className="absolute bottom-20 right-20 w-40 h-40 border-4 border-white rotate-45" style={{ animationDelay: '0.5s' }} />
          <Shirt className="absolute top-1/3 right-1/4 w-24 h-24 text-white animate-pulse" style={{ animationDelay: '1s' }} />
          <Music className="absolute bottom-1/3 left-1/4 w-20 h-20 text-white animate-pulse" style={{ animationDelay: '1.5s' }} />
        </div>
        
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 glass px-6 py-3 rounded-full mb-6 shadow-2xl animate-bounce">
            <Sparkles className="w-5 h-5 text-yellow-300" />
            <span className="text-white font-bold drop-shadow-lg tracking-wide">✨ Nueva Colección 2025 ✨</span>
            <Sparkles className="w-5 h-5 text-yellow-300" />
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-8xl font-black text-white mb-8 leading-tight" style={{ 
            textShadow: '0 4px 20px rgba(0,0,0,0.6), 0 8px 40px rgba(0,0,0,0.4)',
            animation: 'slideDown 0.8s ease-out'
          }}>
            BAILA CON<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-cyan-300 animate-pulse" style={{ 
              filter: 'drop-shadow(0 0 20px rgba(0,200,255,0.5))',
              textShadow: 'none'
            }}>
              ESTILO & ENERGÍA
            </span>
          </h1>

          <div className="glass-strong rounded-2xl p-8 mb-10 max-w-3xl mx-auto shadow-2xl" style={{
            animation: 'fadeIn 1s ease-out 0.3s backwards'
          }}>
            <p className="text-xl sm:text-2xl text-white font-semibold leading-relaxed" style={{
              textShadow: '0 2px 10px rgba(0,0,0,0.5)'
            }}>
              Descubre la colección más vibrante de ropa deportiva para Zumba.<br />
              <span className="text-cyan-200">Comodidad, estilo y calidad en cada movimiento.</span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center" style={{
            animation: 'fadeIn 1s ease-out 0.6s backwards'
          }}>
            <Link to={createPageUrl("Shop")}>
              <Button className="neo-brutal-btn bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 text-white font-black text-xl px-12 py-7 hover:scale-110 hover:shadow-2xl transition-all duration-300 relative overflow-hidden group">
                <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                <span className="relative flex items-center">
                  Ver Tienda
                  <ArrowRight className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
            </Link>
            <Button 
              variant="outline" 
              className="neo-brutal-btn bg-white/20 backdrop-blur-md text-white border-2 border-white font-bold text-xl px-10 py-7 hover:bg-white hover:text-purple-600 hover:scale-105 transition-all duration-300 shadow-2xl"
            >
              Ver Colección
            </Button>
          </div>
        </div>

        {/* Floating decorative elements with better visibility */}
        <div className="absolute top-1/4 left-10 w-24 h-24 bg-cyan-400 rounded-full opacity-30 blur-2xl animate-pulse" />
        <div className="absolute bottom-1/4 right-10 w-40 h-40 bg-purple-500 rounded-full opacity-30 blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-pink-400 rounded-full opacity-25 blur-2xl animate-pulse" style={{ animationDelay: '2s' }} />
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-strong rounded-3xl p-10 hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer group border-2 border-white/30">
              <div className="w-20 h-20 neo-brutal-btn bg-gradient-to-br from-pink-400 to-pink-600 rounded-2xl flex items-center justify-center mb-6 shadow-2xl group-hover:rotate-6 transition-transform duration-300">
                <Zap className="w-10 h-10 text-white drop-shadow-lg" />
              </div>
              <h3 className="text-3xl font-black text-white mb-4 drop-shadow-lg group-hover:text-cyan-200 transition-colors">
                Alta Calidad
              </h3>
              <p className="text-white/95 text-lg leading-relaxed" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}>
                Telas premium, transpirables y de secado rápido para tu máximo rendimiento.
              </p>
            </div>

            <div className="glass-strong rounded-3xl p-10 hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer group border-2 border-white/30">
              <div className="w-20 h-20 neo-brutal-btn bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-2xl group-hover:rotate-6 transition-transform duration-300">
                <Heart className="w-10 h-10 text-white drop-shadow-lg" />
              </div>
              <h3 className="text-3xl font-black text-white mb-4 drop-shadow-lg group-hover:text-cyan-200 transition-colors">
                Diseños Únicos
              </h3>
              <p className="text-white/95 text-lg leading-relaxed" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}>
                Colores vibrantes y estampados llamativos que te harán brillar en cada clase.
              </p>
            </div>

            <div className="glass-strong rounded-3xl p-10 hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer group border-2 border-white/30">
              <div className="w-20 h-20 neo-brutal-btn bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-2xl flex items-center justify-center mb-6 shadow-2xl group-hover:rotate-6 transition-transform duration-300">
                <Star className="w-10 h-10 text-white drop-shadow-lg" />
              </div>
              <h3 className="text-3xl font-black text-white mb-4 drop-shadow-lg group-hover:text-cyan-200 transition-colors">
                Comodidad Total
              </h3>
              <p className="text-white/95 text-lg leading-relaxed" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}>
                Diseñados específicamente para los movimientos dinámicos del Zumba y fitness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-transparent" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12 glass-strong rounded-3xl p-10 max-w-4xl mx-auto shadow-2xl border-2 border-white/30">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-4" style={{ 
              textShadow: '0 4px 20px rgba(0,0,0,0.6)'
            }}>
              ⭐ Productos Destacados ⭐
            </h2>
            <p className="text-2xl text-cyan-200 font-semibold" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
              Los favoritos de nuestra comunidad Zumba Queen
            </p>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="w-16 h-16 border-4 border-white/30 border-t-cyan-400 rounded-full animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link to={createPageUrl("Shop")}>
              <Button className="neo-brutal-btn bg-white text-purple-600 font-black text-xl px-12 py-7 hover:scale-110 hover:shadow-2xl transition-all duration-300 relative overflow-hidden group">
                <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative flex items-center group-hover:text-white transition-colors">
                  Ver Todos los Productos
                  <ArrowRight className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 mb-8">
        <div className="max-w-5xl mx-auto glass-strong rounded-3xl p-14 text-center shadow-2xl border-2 border-white/30 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative z-10">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6" style={{ 
              textShadow: '0 4px 20px rgba(0,0,0,0.6)'
            }}>
              💃 ¿Lista para Brillar? 💃
            </h2>
            <p className="text-2xl text-white font-semibold mb-10 max-w-2xl mx-auto leading-relaxed" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
              Únete a <span className="text-cyan-200 font-black">miles de Zumba Queens</span> que ya confían en nuestra ropa para dar lo mejor en cada clase.
            </p>
            <Link to={createPageUrl("Shop")}>
              <Button className="neo-brutal-btn bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-white font-black text-2xl px-14 py-8 hover:scale-110 hover:shadow-2xl transition-all duration-300 relative overflow-hidden group">
                <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                <span className="relative flex items-center">
                  Comprar Ahora
                  <Sparkles className="w-6 h-6 ml-3 animate-pulse" />
                </span>
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}