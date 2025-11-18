import React, { useContext, useState } from 'react';
import './FoodItem.css';
import { assets } from '../../assets/assets';
import { StoreContext } from '../../Context/StoreContext';

const FoodItem = ({ image, name, price, desc, id }) => {
    const [itemCount, setItemCount] = useState(0);
    const { cartItems, addToCart, removeFromCart, url, currency } = useContext(StoreContext);

    // Ensure cartItems is defined and initialized as an empty object if not available
    if (!cartItems) {
        return <div>Loading...</div>; // Fallback in case cartItems is undefined
    }

    // Use optional chaining to safely access cartItems[id]
    const itemCountInCart = cartItems?.[id] || 0; // Default to 0 if cartItems[id] is undefined

    return (
        <div className="food-item">
            <div className="food-item-img-container">
                <img className="food-item-image" src={`${url}/images/${image}`} alt={name} />
                {/* Conditionally render based on whether the item is in the cart */}
                {!itemCountInCart ? (
                    <img className="add" onClick={() => addToCart(id)} src={assets.add_icon_white} alt="Add to cart" />
                ) : (
                    <div className="food-item-counter">
                        <img
                            src={assets.remove_icon_red}
                            onClick={() => removeFromCart(id)}
                            alt="Remove from cart"
                        />
                        <p>{itemCountInCart}</p>
                        <img
                            src={assets.add_icon_green}
                            onClick={() => addToCart(id)}
                            alt="Add more to cart"
                        />
                    </div>
                )}
            </div>
            <div className="food-item-info">
                <div className="food-item-name-rating">
                    <p>{name}</p>
                    <img src={assets.rating_starts} alt="Rating" />
                </div>
                <p className="food-item-desc">{desc}</p>
                <p className="food-item-price">{currency}{price}</p>
            </div>
        </div>
    );
};

export default FoodItem;
