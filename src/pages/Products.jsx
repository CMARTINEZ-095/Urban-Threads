import ProductCard from "../components/ProductCard";

const products = [
  {
    id: 1,
    icon: "👕",
    name: "Camiseta Básica Urban",
    description: "Algodón 100% orgánico",
    price: 29,
  },
  {
    id: 2,
    icon: "👖",
    name: "Jeans Slim Fit",
    description: "Denim premium stretch",
    price: 89,
  },
  {
    id: 3,
    icon: "🧥",
    name: "Sudadera Oversize",
    description: "Algodón French Terry",
    price: 65,
  },
  {
    id: 4,
    icon: "🧥",
    name: "Chaqueta Bomber",
    description: "Nylon resistente al agua",
    price: 120,
  },
  {
    id: 5,
    icon: "🧢",
    name: "Gorra Snapback",
    description: "Bordado premium",
    price: 35,
  },
  {
    id: 6,
    icon: "👟",
    name: "Zapatillas Urban",
    description: "Suela de goma antideslizante",
    price: 95,
  },
];

function Products() {
  return (
    <section className="products-section">
      <div className="container">
        <div className="section-heading">
          <h2>NUESTRA COLECCIÓN</h2>
          <p>Estilo urbano para cada ocasión</p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              icon={product.icon}
              name={product.name}
              description={product.description}
              price={product.price}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;