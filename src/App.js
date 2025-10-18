import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem, incrementQuantity, decrementQuantity } from './cartSlice';

const products = [
  { id: 1, name: 'Laptop', price: 50000 },
  { id: 2, name: 'Phone', price: 20000 },
  { id: 3, name: 'Headphones', price: 2000 },
];

function App() {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart.items);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', fontFamily: 'Arial' }}>
      <h1 style={{ textAlign: 'center' }}>E-Commerce Demo</h1>
      
      <h2>Products</h2>
      <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
        {products.map(product => (
          <div key={product.id} style={{ border: '1px solid #ccc', padding: '10px', width: '200px' }}>
            <h3>{product.name}</h3>
            <p>Price: ₹{product.price}</p>
            <button onClick={() => dispatch(addItem(product))}>Add to Cart</button>
          </div>
        ))}
      </div>

      <h2>Cart</h2>
      {cart.length === 0 ? <p>Cart is empty</p> :
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ border: '1px solid #ccc' }}>Product</th>
              <th style={{ border: '1px solid #ccc' }}>Price</th>
              <th style={{ border: '1px solid #ccc' }}>Quantity</th>
              <th style={{ border: '1px solid #ccc' }}>Total</th>
              <th style={{ border: '1px solid #ccc' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {cart.map(item => (
              <tr key={item.id}>
                <td style={{ border: '1px solid #ccc', textAlign: 'center' }}>{item.name}</td>
                <td style={{ border: '1px solid #ccc', textAlign: 'center' }}>₹{item.price}</td>
                <td style={{ border: '1px solid #ccc', textAlign: 'center' }}>{item.quantity}</td>
                <td style={{ border: '1px solid #ccc', textAlign: 'center' }}>₹{item.price * item.quantity}</td>
                <td style={{ border: '1px solid #ccc', textAlign: 'center' }}>
                  <button onClick={() => dispatch(incrementQuantity(item.id))}>+</button>
                  <button onClick={() => dispatch(decrementQuantity(item.id))}>-</button>
                  <button onClick={() => dispatch(removeItem(item.id))}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      }

      <h3>Total: ₹{total}</h3>
    </div>
  );
}

export default App;
