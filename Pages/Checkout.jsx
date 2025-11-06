import React, { useState } from "react";
import { useCart } from "../components/cart/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, CreditCard, Truck, CheckCircle2, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";

export default function Checkout() {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    cardNumber: "",
    cardExpiry: "",
    cardCVV: ""
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsProcessing(false);
    setOrderComplete(true);

    // Clear cart after successful order
    setTimeout(() => {
      clearCart();
      navigate(createPageUrl("Home"));
    }, 3000);
  };

  if (cartItems.length === 0 && !orderComplete) {
    return (
      <div className="min-h-screen py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="glass-strong rounded-3xl p-12 text-center shadow-2xl border-2 border-white/30">
            <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-12 h-12 text-white/40" />
            </div>
            <h2 className="text-4xl font-black text-white mb-4 drop-shadow-lg">
              Tu carrito está vacío
            </h2>
            <p className="text-xl text-white/80 mb-8">
              Agrega productos antes de proceder al pago
            </p>
            <Link to={createPageUrl("Shop")}>
              <Button className="neo-brutal-btn bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-black text-lg px-10 py-6">
                Ir a la Tienda
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen py-16 px-4 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-strong rounded-3xl p-12 text-center shadow-2xl border-2 border-white/30 max-w-2xl"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl"
          >
            <CheckCircle2 className="w-12 h-12 text-white" />
          </motion.div>
          <h2 className="text-5xl font-black text-white mb-4 drop-shadow-lg">
            ¡Pedido Confirmado! 🎉
          </h2>
          <p className="text-2xl text-cyan-200 font-semibold mb-8">
            Tu compra ha sido procesada exitosamente
          </p>
          <p className="text-white/80 text-lg mb-8">
            Recibirás un correo de confirmación con los detalles de tu pedido.
            <br />Redirigiéndote a la página principal...
          </p>
          <div className="flex justify-center">
            <div className="w-16 h-16 border-4 border-white/20 border-t-cyan-400 rounded-full animate-spin" />
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link to={createPageUrl("Shop")}>
            <Button variant="ghost" className="text-white hover:bg-white/20 mb-4">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Volver a la Tienda
            </Button>
          </Link>
          <div className="glass-strong rounded-3xl p-8 shadow-2xl border-2 border-white/30">
            <h1 className="text-5xl md:text-6xl font-black text-white drop-shadow-2xl">
              💳 Finalizar Compra
            </h1>
            <p className="text-xl text-white/80 mt-2 font-medium">
              Completa tu información para procesar el pedido
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Información Personal */}
              <div className="glass-strong rounded-2xl p-6 shadow-xl border-2 border-white/30">
                <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-2 drop-shadow-lg">
                  <Truck className="w-6 h-6 text-cyan-300" />
                  Información de Envío
                </h2>
                <div className="grid gap-4">
                  <div>
                    <Label htmlFor="fullName" className="text-white font-bold mb-2">
                      Nombre Completo *
                    </Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      className="neo-brutal-btn bg-white/10 text-white border-white placeholder:text-white/50"
                      placeholder="Tu nombre completo"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email" className="text-white font-bold mb-2">
                        Email *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="neo-brutal-btn bg-white/10 text-white border-white placeholder:text-white/50"
                        placeholder="tu@email.com"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-white font-bold mb-2">
                        Teléfono *
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="neo-brutal-btn bg-white/10 text-white border-white placeholder:text-white/50"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="address" className="text-white font-bold mb-2">
                      Dirección *
                    </Label>
                    <Input
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      className="neo-brutal-btn bg-white/10 text-white border-white placeholder:text-white/50"
                      placeholder="Calle, número, apartamento"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city" className="text-white font-bold mb-2">
                        Ciudad *
                      </Label>
                      <Input
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                        className="neo-brutal-btn bg-white/10 text-white border-white placeholder:text-white/50"
                        placeholder="Tu ciudad"
                      />
                    </div>
                    <div>
                      <Label htmlFor="zipCode" className="text-white font-bold mb-2">
                        Código Postal *
                      </Label>
                      <Input
                        id="zipCode"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        required
                        className="neo-brutal-btn bg-white/10 text-white border-white placeholder:text-white/50"
                        placeholder="00000"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Información de Pago */}
              <div className="glass-strong rounded-2xl p-6 shadow-xl border-2 border-white/30">
                <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-2 drop-shadow-lg">
                  <CreditCard className="w-6 h-6 text-cyan-300" />
                  Información de Pago
                </h2>
                <div className="grid gap-4">
                  <div>
                    <Label htmlFor="cardNumber" className="text-white font-bold mb-2">
                      Número de Tarjeta *
                    </Label>
                    <Input
                      id="cardNumber"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      required
                      maxLength="19"
                      className="neo-brutal-btn bg-white/10 text-white border-white placeholder:text-white/50"
                      placeholder="1234 5678 9012 3456"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="cardExpiry" className="text-white font-bold mb-2">
                        Vencimiento *
                      </Label>
                      <Input
                        id="cardExpiry"
                        name="cardExpiry"
                        value={formData.cardExpiry}
                        onChange={handleInputChange}
                        required
                        placeholder="MM/AA"
                        maxLength="5"
                        className="neo-brutal-btn bg-white/10 text-white border-white placeholder:text-white/50"
                      />
                    </div>
                    <div>
                      <Label htmlFor="cardCVV" className="text-white font-bold mb-2">
                        CVV *
                      </Label>
                      <Input
                        id="cardCVV"
                        name="cardCVV"
                        value={formData.cardCVV}
                        onChange={handleInputChange}
                        required
                        maxLength="4"
                        placeholder="123"
                        className="neo-brutal-btn bg-white/10 text-white border-white placeholder:text-white/50"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isProcessing}
                className="w-full neo-brutal-btn bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-white font-black text-xl py-8 hover:scale-105 transition-all shadow-2xl disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin mr-3" />
                    Procesando...
                  </>
                ) : (
                  <>
                    Confirmar Pedido - ${getCartTotal().toFixed(2)}
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="glass-strong rounded-2xl p-6 shadow-xl border-2 border-white/30 sticky top-24">
              <h2 className="text-2xl font-black text-white mb-6 drop-shadow-lg">
                Resumen del Pedido
              </h2>
              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                  <div key={item.cartItemId} className="flex gap-3">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-gradient-to-br from-purple-400/20 to-pink-400/20 flex-shrink-0">
                      {item.image_url && (
                        <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-bold text-sm line-clamp-1">
                        {item.name}
                      </h4>
                      <p className="text-white/70 text-xs">
                        Cantidad: {item.quantity}
                      </p>
                      <p className="text-cyan-200 font-black">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="border-t-2 border-white/30 pt-4 space-y-2">
                <div className="flex justify-between text-white/80">
                  <span>Subtotal:</span>
                  <span className="font-bold">${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-white/80">
                  <span>Envío:</span>
                  <span className="font-bold text-green-400">GRATIS</span>
                </div>
                <div className="flex justify-between text-white text-xl font-black pt-2 border-t border-white/20">
                  <span>Total:</span>
                  <span className="text-cyan-200">${getCartTotal().toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}