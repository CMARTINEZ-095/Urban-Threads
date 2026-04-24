function ProductCard({ icon, name, description, price }) {
  const handleAddProduct = () => {
    console.log(`Producto añadido: ${name}`);
  };

  return (
    <article className="product-card">
      <div className="product-image">
        <span>{icon}</span>
      </div>

      <div className="product-content">
        <h3>{name}</h3>
        <p>{description}</p>

        <div className="product-actions">
          <strong>€{price}</strong>
          <button type="button" onClick={handleAddProduct}>
            AÑADIR
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;