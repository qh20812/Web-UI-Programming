import React from 'react'
import { useState } from 'react';

export default function Ex2() {
    const [pizza, setPizza] = useState({
        name: "Spicy Pepperoni",
        toppings: ["Mushroom"],
    });
    const handleClick =()=>{
        // hoàn tất logic để thêm topping topping cho Pizza
        setPizza({
            ...pizza,
            toppings: [...pizza.toppings, "Cheese", "Olives"],
        });
    }
  return (
    <div className='bg-white rounded-lg shadow-lg p-6 align-items-center justify-content-center text-center'>
        <h1 className='text-2xl font-bold mb-4 uppercase'>Bài tập 2</h1>
        <p className='text-lg mb-2'>Tên Pizza: {pizza.name}</p>
        <p className='text-lg mb-2'>Toppings: {pizza.toppings.join(", ")}</p>
        <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded' onClick={handleClick}>Thêm Topping</button>
    </div>
  )
}
