import React from 'react';
import { useDispatch } from 'react-redux';
import { incrementQuantity, decrementQuantity, removeItem } from '../redux/cartSlice';

function CartItem({ id, image, title, price, quantity }) {
  const dispatch = useDispatch();

  return (
    <div className="cartItem">
      <img src={image} alt={title} />
      <div>
        <h3>{title}</h3>
        <p>₹{price}</p>
        <div>
          <button onClick={() => dispatch(decrementQuantity(id))}>-</button>
          <span>{quantity}</span>
          <button onClick={() => dispatch(incrementQuantity(id))}>+</button>
        </div>
        <button onClick={() => dispatch(removeItem(id))}>Remove</button>
      </div>
    </div>
  );
}

export default CartItem;
