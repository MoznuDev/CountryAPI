
import './App.css'
import RootLayout from './Components/Layout/RootLayout'
import Home from './Components/Page/Home'
import About from './Components/Page/About'
import { Routes, Route} from 'react-router-dom';
import Shop from './Components/Page/Shop';
import Contract from './Components/Page/Contract';
import Journal from './Components/Page/Journal';
import { CartProvider } from './context/CartContext';
function App() {
  

  return (
    <>
   <CartProvider>
    <Routes>
      <Route path="/" element={<RootLayout/>}>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/contract" element={<Contract />} />
        <Route path="/journal" element={<Journal />} />
      </Route>
    </Routes>
   </CartProvider>
    </>
  )
}

export default App
