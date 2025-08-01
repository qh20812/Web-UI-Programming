import React from 'react'
import { useState } from 'react';

export default function Ex1() {
    const [game, setGame]= useState({
        id:1,
        player:{
            name: "Donald Trump",
        },
    });
    const handleClick = (()=>{
        setGame({
            ...game,
            player: {
                ...game.player,
                name: "Joe Biden",
            }
        })
    })
  return (
    <div className='bg-white rounded-lg shadow-lg p-6 align-items-center justify-content-center text-center'>
        <h1 className='text-2xl font-bold mb-4 uppercase'>Bài tập 1</h1>
        <p className='text-lg mb-2'>Tên người chơi: {game.player.name}</p>
        <button  className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded' onClick={handleClick}>Đổi tên người chơi</button>
    </div>
  )
}