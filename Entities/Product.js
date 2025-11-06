{
  "name": "Product",
  "type": "object",
  "properties": {
    "name": {
      "type": "string",
      "description": "Nombre del producto"
    },
    "description": {
      "type": "string",
      "description": "Descripci\u00f3n detallada del producto"
    },
    "category": {
      "type": "string",
      "enum": [
        "ropa",
        "calzado",
        "accesorios"
      ],
      "description": "Categor\u00eda principal del producto"
    },
    "type": {
      "type": "string",
      "description": "Tipo espec\u00edfico de producto (ej: tank top, leggings, etc)"
    },
    "price": {
      "type": "number",
      "description": "Precio en d\u00f3lares"
    },
    "image_url": {
      "type": "string",
      "description": "URL de la imagen del producto"
    },
    "colors": {
      "type": "array",
      "items": {
        "type": "string"
      },
      "description": "Colores disponibles"
    },
    "sizes": {
      "type": "array",
      "items": {
        "type": "string"
      },
      "description": "Tallas disponibles"
    },
    "featured": {
      "type": "boolean",
      "default": false,
      "description": "Si el producto es destacado"
    },
    "stock": {
      "type": "integer",
      "default": 0,
      "description": "Cantidad en inventario"
    }
  },
  "required": [
    "name",
    "category",
    "price"
  ]
}