import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Star, Check } from "lucide-react";
import { useCart } from "../cart/CartContext";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const categoryColors = {
  ropa: "bg-pink-500",
  calzado: "bg-purple-500",
  accesorios: "bg-cyan-500"
};

export default function ProductCard({ product }) {
  const { addToCart, openCart } = useCart();
  const [showDialog, setShowDialog] = useState(false);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    // If product has sizes or colors, show selection dialog
    if ((product.sizes && product.sizes.length > 0) || 
        (product.colors && product.colors.length > 0)) {
      setShowDialog(true);
    } else {
      // Add directly to cart
      addToCart(product);
      showAddedFeedback();
    }
  };

  const handleConfirmAdd = () => {
    const size = product.sizes && product.sizes.length > 0 ? selectedSize : null;
    const color = product.colors && product.colors.length > 0 ? selectedColor : null;
    
    addToCart(product, size, color);
    setShowDialog(false);
    setSelectedSize("");
    setSelectedColor("");
    showAddedFeedback();
  };

  const showAddedFeedback = () => {
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      openCart();
    }, 800);
  };

  const canConfirmAdd = () => {
    if (product.sizes && product.sizes.length > 0 && !selectedSize) return false;
    if (product.colors && product.colors.length > 0 && !selectedColor) return false;
    return true;
  };

  return (
    <>
      <div className="group glass-strong rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl border-2 border-white/30">
        {/* Image */}
        <div className="relative h-64 bg-gradient-to-br from-purple-400/20 to-pink-400/20 overflow-hidden">
          {product.image_url ? (
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center">
                <ShoppingCart className="w-12 h-12 text-white/60" />
              </div>
            </div>
          )}
          
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {product.featured && (
            <div className="absolute top-4 right-4 animate-bounce">
              <Badge className="neo-brutal-btn bg-yellow-400 text-black font-black border-black shadow-xl">
                <Star className="w-3 h-3 mr-1 fill-black" />
                Destacado
              </Badge>
            </div>
          )}

          <div className="absolute top-4 left-4">
            <Badge className={`${categoryColors[product.category]} text-white font-bold border-2 border-black shadow-lg`}>
              {product.category.toUpperCase()}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 bg-gradient-to-b from-transparent to-white/5">
          <h3 className="text-xl font-black text-white mb-2 line-clamp-2 group-hover:text-cyan-200 transition-colors" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
            {product.name}
          </h3>
          
          {product.description && (
            <p className="text-white/90 text-sm mb-4 line-clamp-2" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}>
              {product.description}
            </p>
          )}

          {product.type && (
            <p className="text-cyan-200 text-xs font-bold mb-3 uppercase tracking-wider" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}>
              ✨ {product.type}
            </p>
          )}

          {/* Colors & Sizes */}
          <div className="flex gap-4 mb-4 flex-wrap">
            {product.colors && product.colors.length > 0 && (
              <div className="flex gap-1 items-center">
                <span className="text-white/80 text-xs font-semibold mr-1">Colores:</span>
                {product.colors.slice(0, 3).map((color, index) => (
                  <div
                    key={index}
                    className="w-6 h-6 rounded-full border-3 border-black shadow-lg hover:scale-125 transition-transform cursor-pointer"
                    style={{ backgroundColor: color.toLowerCase() }}
                    title={color}
                  />
                ))}
                {product.colors.length > 3 && (
                  <span className="text-white/80 text-xs font-bold">+{product.colors.length - 3}</span>
                )}
              </div>
            )}

            {product.sizes && product.sizes.length > 0 && (
              <div className="flex gap-1 items-center">
                <span className="text-white/80 text-xs font-semibold">
                  {product.sizes.slice(0, 3).join(', ')}
                  {product.sizes.length > 3 && ' +'}
                </span>
              </div>
            )}
          </div>

          {/* Price & Button */}
          <div className="flex items-center justify-between pt-4 border-t border-white/20">
            <div>
              <p className="text-4xl font-black text-white mb-1" style={{ 
                textShadow: '0 2px 10px rgba(0,200,255,0.4)'
              }}>
                ${product.price}
              </p>
              {product.stock > 0 && (
                <p className="text-cyan-200 text-xs font-bold">
                  ✓ {product.stock} disponibles
                </p>
              )}
            </div>

            <Button 
              onClick={handleAddToCart}
              disabled={product.stock === 0 || isAdded}
              className={`neo-brutal-btn ${
                isAdded 
                  ? 'bg-green-500' 
                  : 'bg-gradient-to-r from-cyan-400 to-blue-500'
              } text-white font-black hover:scale-110 transition-all duration-300 shadow-xl relative group disabled:opacity-50`}
            >
              <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 rounded transition-opacity" />
              {isAdded ? (
                <Check className="w-5 h-5 relative z-10" />
              ) : (
                <ShoppingCart className="w-5 h-5 relative z-10" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Selection Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="glass-strong border-2 border-white/30">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black text-white drop-shadow-lg">
              Selecciona las opciones
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            {/* Product Preview */}
            <div className="flex gap-4 items-center glass rounded-xl p-3">
              <div className="w-16 h-16 rounded-lg overflow-hidden bg-gradient-to-br from-purple-400/20 to-pink-400/20">
                {product.image_url && (
                  <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                )}
              </div>
              <div>
                <h4 className="text-white font-bold">{product.name}</h4>
                <p className="text-cyan-200 font-black text-lg">${product.price}</p>
              </div>
            </div>

            {/* Size Selection */}
            {product.sizes && product.sizes.length > 0 && (
              <div>
                <label className="text-white font-bold mb-2 block">
                  Selecciona talla:
                </label>
                <Select value={selectedSize} onValueChange={setSelectedSize}>
                  <SelectTrigger className="neo-brutal-btn bg-white/10 text-white border-white">
                    <SelectValue placeholder="Elige una talla" />
                  </SelectTrigger>
                  <SelectContent>
                    {product.sizes.map((size) => (
                      <SelectItem key={size} value={size}>
                        {size}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Color Selection */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <label className="text-white font-bold mb-2 block">
                  Selecciona color:
                </label>
                <div className="flex gap-2 flex-wrap">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-10 h-10 rounded-full border-3 ${
                        selectedColor === color ? 'border-white scale-125' : 'border-black'
                      } transition-all shadow-lg hover:scale-110`}
                      style={{ backgroundColor: color.toLowerCase() }}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Add to Cart Button */}
            <Button
              onClick={handleConfirmAdd}
              disabled={!canConfirmAdd()}
              className="w-full neo-brutal-btn bg-gradient-to-r from-pink-500 to-purple-600 text-white font-black text-lg py-6 hover:scale-105 transition-all shadow-xl disabled:opacity-50"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              Agregar al Carrito
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}