import "./Product.css";

function ProductCard({ image, price }) {
  return (
    <div className="product-card">
      <img src={image} alt="product" />
      <h3>₹{price}</h3>
      <button>Add to Cart</button>
    </div>
  );
}

export default ProductCard;
