import ProductCard from "./ProductCard";

import laptop from "../assets/img.png";
import mobile from "../assets/mobile.jpeg";
import headphone from "../assets/headphone.jpg";
import bluetooth from "../assets/bluetooth.jpeg";
import smartwatch from "../assets/smartwatch.jpeg";
import keyboard from "../assets/keyboard.jpeg";
import mouse from "../assets/mouse.jpg";
import speaker from "../assets/speaker.jpeg";
import powerbank from "../assets/powerbank.jpeg";

function ProductList() {
  const products = [
    { id: 1, image: laptop, price: 55000 },
    { id: 2, image: mobile, price: 18000 },
    { id: 3, image: headphone, price: 3000 },
    { id:4 , image:bluetooth, price:1500},
    { id: 5, image: smartwatch, price: 2500 },
  { id: 6, image: keyboard, price: 1200 },
  { id: 7, image: mouse, price: 800 },
  { id: 8, image: speaker, price: 2200 },
  { id: 9, image: powerbank, price: 1800 },
  ];

  return (
    <div className="product-list">
      {products.map((item) => (
        <ProductCard
          key={item.id}
          image={item.image}
          price={item.price}
        />
      ))}
    </div>
  );
}

export default ProductList;
