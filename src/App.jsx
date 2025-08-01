import Navbar from './components/layout/Navbar.jsx';
import './App.css'
import { Routes, Route } from 'react-router-dom';
import Ex1 from './components/ex/Ex1.jsx';
import Ex2 from './components/ex/Ex2.jsx';
import Ex3 from './components/ex/Ex3.jsx';
import Ex4 from './components/ex/Ex4.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="container mx-auto px-6 py-8">
        <Routes>
          <Route path="/ex1" element={<Ex1 />} />
          <Route path="/ex2" element={<Ex2 />} />
          <Route path="/ex3" element={<Ex3 />} />
          <Route path="/ex4" element={<Ex4 />} />
          <Route path="/" element={
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h1 className="text-3xl font-bold text-gray-800 mb-4">
                Tailwind CSS Test
              </h1>
              <p className="text-gray-600 mb-4">
                Nếu bạn thấy text này có màu xám và background trắng với shadow, 
                thì Tailwind CSS đã hoạt động!
              </p>
              <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                Test Button
              </button>
            </div>
          } />
        </Routes>
      </div>
    </div>
  )
}