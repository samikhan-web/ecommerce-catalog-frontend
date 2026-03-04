import React, { useState, useEffect } from "react";
import placeholder from "../assets/placeholder.png";

const ProductCard = ({ product }) => {
  const [imgSrc, setImgSrc] = useState(placeholder);

  useEffect(() => {
    if (
      product.image &&
      !product.image.includes("via.placeholder.com")
    ) {
      setImgSrc(product.image);
    } else {
      setImgSrc(placeholder);
    }
  }, [product.image]);

  const handleImageError = () => {
    setImgSrc(placeholder);
  };

  return (
    <div className="col-sm-6 col-md-4 col-lg-3 mb-4">
      <div className="card h-100 shadow-sm border-0">
        <img
          src={imgSrc}
          className="card-img-top"
          alt={product.name}
          style={{ objectFit: "cover", height: "200px" }}
          onError={handleImageError}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{product.name}</h5>
          <p className="card-text text-muted mb-1">
            Category: {product.category}
          </p>
          <p className="card-text fw-bold mb-2">${product.price}</p>
          <p
            className={`mb-2 ${
              product.stock > 0 ? "text-success" : "text-danger"
            }`}
          >
            {product.stock > 0 ? "In Stock" : "Out of Stock"}
          </p>
          <button className="btn btn-primary mt-auto">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;