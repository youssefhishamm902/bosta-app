import React from "react";
import { useDispatch } from "react-redux";
import { useHistory } from "react-router-dom";
import { addToCart } from "../store/cartSlice";

const ProductCard = ({ product }) => {
    const dispatch = useDispatch();
    const history = useHistory();

    const handleAddToCart = (e) => {
        e.stopPropagation();
        dispatch(addToCart(product));
    };

    return (
        <div
            className="product-card"
            onClick={() => history.push(`/products/${product.id}`)}
        >
            <div className="product-card__image-wrapper">
                <img
                    src={product.image}
                    alt={product.title}
                    className="product-card__image"
                />
            </div>
            <div className="product-card__body">
                <p className="product-card__category">{product.category}</p>
                <h3 className="product-card__title">{product.title}</h3>
                <div className="product-card__footer">
                    <span className="product-card__price">${product.price?.toFixed(2)}</span>
                    <button className="btn btn--primary" onClick={handleAddToCart}>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
