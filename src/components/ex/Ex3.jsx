import React from 'react'
import { useState } from 'react';

export default function Ex3() {
    const [cart, setCart] = useState({
        discount: 0.1,
        items: [
            { id: 1, title: "T-Shirt", quantity: 1},
            { id: 2, title: "Jeans", quantity: 1},
        ],
    });
    const handleClick = (id) => {
        setCart({
            ...cart,
            items: cart.items.map(item =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        });
    };
  return (
    <div className='bg-white rounded-lg shadow-lg p-6 align-items-center justify-content-center text-center'>
      <h1 className="text-2xl font-bold mb-4">Bài tập 3</h1>
      <ul className="divide-y divide-gray-200 mb-4">
        {cart.items.map(item => (
          <li key={item.id} className="flex items-center justify-between py-2">
            <span className="font-medium">{item.title}</span>
            <div className="flex items-center space-x-2">
              <span className="text-gray-700">Số lượng: {item.quantity}</span>
              <button
                className="bg-blue-500 hover:bg-blue-700 text-white px-3 py-1 rounded"
                onClick={() => handleClick(item.id)}
              >
                +
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="text-right text-gray-600">Discount: {cart.discount * 100}%</div>
    </div>
  );
}
