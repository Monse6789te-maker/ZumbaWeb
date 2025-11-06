import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const categories = [
  { id: "all", name: "Todos", color: "bg-white" },
  { id: "ropa", name: "Ropa", color: "bg-pink-500" },
  { id: "calzado", name: "Calzado", color: "bg-purple-500" },
  { id: "accesorios", name: "Accesorios", color: "bg-cyan-500" },
];

const types = {
  ropa: [
    "Tank Top",
    "Crop Top",
    "Camiseta",
    "Bra Deportivo",
    "Leggings",
    "Pantalones",
    "Shorts",
    "Sudadera",
    "Chaqueta"
  ],
  calzado: [
    "Zapatillas Zumba"
  ],
  accesorios: [
    "Botella de Agua",
    "Toalla",
    "Bolsa",
    "Bandana",
    "Gorra",
    "Pulsera",
    "Llavero"
  ]
};

export default function ProductFilters({
  selectedCategory,
  setSelectedCategory,
  selectedType,
  setSelectedType,
  products
}) {
  const availableTypes = selectedCategory === "all" 
    ? Object.values(types).flat()
    : types[selectedCategory] || [];

  const getProductCount = (category) => {
    if (category === "all") return products.length;
    return products.filter(p => p.category === category).length;
  };

  return (
    <div className="space-y-6">
      {/* Categories */}
      <div className="glass-strong rounded-2xl p-6 shadow-xl">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2 drop-shadow-lg">
          Categorías
        </h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant="ghost"
              onClick={() => {
                setSelectedCategory(category.id);
                setSelectedType("all");
              }}
              className={`w-full justify-between text-left transition-all ${
                selectedCategory === category.id
                  ? 'neo-brutal-btn bg-white text-black font-bold'
                  : 'text-white hover:bg-white/10 drop-shadow-md'
              }`}
            >
              <span className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${category.color}`} />
                {category.name}
              </span>
              <Badge variant="secondary" className="bg-white/20 text-white">
                {getProductCount(category.id)}
              </Badge>
            </Button>
          ))}
        </div>
      </div>

      {/* Types */}
      {selectedCategory !== "all" && availableTypes.length > 0 && (
        <div className="glass-strong rounded-2xl p-6 shadow-xl">
          <h3 className="text-xl font-bold text-white mb-4 drop-shadow-lg">
            Tipo de Producto
          </h3>
          <div className="space-y-2">
            <Button
              variant="ghost"
              onClick={() => setSelectedType("all")}
              className={`w-full justify-start text-left ${
                selectedType === "all"
                  ? 'neo-brutal-btn bg-white text-black font-bold'
                  : 'text-white hover:bg-white/10 drop-shadow-md'
              }`}
            >
              Todos
            </Button>
            {availableTypes.map((type) => (
              <Button
                key={type}
                variant="ghost"
                onClick={() => setSelectedType(type)}
                className={`w-full justify-start text-left ${
                  selectedType === type
                    ? 'neo-brutal-btn bg-white text-black font-bold'
                    : 'text-white hover:bg-white/10 drop-shadow-md'
                }`}
              >
                {type}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Reset Filters */}
      {(selectedCategory !== "all" || selectedType !== "all") && (
        <Button
          onClick={() => {
            setSelectedCategory("all");
            setSelectedType("all");
          }}
          className="neo-brutal-btn bg-white/20 text-white w-full backdrop-blur-md font-semibold shadow-xl"
        >
          Limpiar Filtros
        </Button>
      )}
    </div>
  );
}