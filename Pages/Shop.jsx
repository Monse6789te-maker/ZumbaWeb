import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";
import ProductCard from "../components/shop/ProductCard";
import ProductFilters from "../components/shop/ProductFilters";

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  const { data: products, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: () => base44.entities.Product.list('-created_date'),
    initialData: [],
  });

  const filteredProducts = products.filter(product => {
    const categoryMatch = selectedCategory === "all" || product.category === selectedCategory;
    const typeMatch = selectedType === "all" || product.type === selectedType;
    return categoryMatch && typeMatch;
  });

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 glass-strong rounded-3xl p-8 shadow-2xl">
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4 drop-shadow-2xl">
            Nuestra Tienda
          </h1>
          <p className="text-xl text-white font-medium drop-shadow-lg">
            Encuentra todo lo que necesitas para tus clases de Zumba
          </p>
        </div>

        {/* Mobile Filter Toggle */}
        <div className="lg:hidden mb-6">
          <Button
            onClick={() => setShowFilters(!showFilters)}
            className="neo-brutal-btn bg-white/20 text-white w-full backdrop-blur-md shadow-xl"
          >
            <Filter className="w-5 h-5 mr-2" />
            {showFilters ? 'Ocultar Filtros' : 'Mostrar Filtros'}
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className={`lg:block ${showFilters ? 'block' : 'hidden'} lg:w-64 flex-shrink-0`}>
            <ProductFilters
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedType={selectedType}
              setSelectedType={setSelectedType}
              products={products}
            />
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="glass-strong rounded-2xl p-4 mb-6 shadow-xl">
              <p className="text-white font-semibold drop-shadow-md">
                Mostrando {filteredProducts.length} productos
              </p>
            </div>

            {isLoading ? (
              <div className="flex justify-center items-center py-20">
                <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin" />
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="glass-strong rounded-2xl p-12 text-center shadow-xl">
                <p className="text-white text-xl drop-shadow-lg">
                  No se encontraron productos con estos filtros.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}