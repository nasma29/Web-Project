import logo from './logo.svg';
import './App.css';
import Home from './pages/home';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/navbar';
import Footer from './components/footer';
import Menu , {menuItems} from './pages/menu';
import About from './pages/about';
import LocateUs from './pages/locateUs';
import Cart from './pages/cart';
import { useState } from 'react';
import Checkout from './pages/Checkout';
import ContactUs from './pages/contactUs';


function App() {
  const [cart , setCart] = useState({});
  return (
    <div className="App">
      <BrowserRouter>
      <Navbar></Navbar>
      <Routes>
      <Route path='/' element = {<Home/>}></Route>
      <Route path='/Menu' element={<Menu cart={cart} setCart={setCart}/>}></Route>
      <Route path='/contact-us' element={<ContactUs/>}></Route>
      <Route path='/locate-us' element={<LocateUs/>}></Route>
      <Route path='/about' element={<About/>}></Route>
      <Route path='/menu' element={<Menu cart= {cart} setCart= {setCart} />}></Route>
      <Route path='/cart' element={<Cart cart={cart} menuItems={menuItems}/>}></Route>
      <Route path='/checkout' element={<Checkout cart={cart} menuItems={menuItems}/>}></Route>








      </Routes>
      <Footer></Footer>
      
      </BrowserRouter>
    </div>
  );
}

export default App;
