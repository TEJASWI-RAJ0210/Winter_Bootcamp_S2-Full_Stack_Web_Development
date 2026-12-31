import { Route, Routes, useNavigate } from "react-router"
import Home from './pages/Home.jsx';
import Products from "./pages/Products.jsx";
import Navbar from "./components/Navbar.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";


function App() {
 
 return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />}/> 
        <Route path="/products" element={<Products />}/>
        <Route path="/products/:id" element={<ProductDetail />}/> 
      </Routes>
    </div>
  )
}

export default App



