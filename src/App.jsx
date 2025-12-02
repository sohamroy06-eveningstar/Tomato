import React, { useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import { Route, Routes } from "react-router-dom";
import Placeorder from "./pages/Placeorder/Placeorder";
import Home from "./pages/Home/Home";
import Cart from "./pages/Cart/Cart";
import Footer from "./components/Footer/Footer";
import LoginPopUp from "./components/LoginPopUp/LoginPopUp";

function App() {
const [showLogin,setShowLogin] = useState(false)

  return (
    <>
    {showLogin?<LoginPopUp setShowLogin={setShowLogin}/>:<></>}


    <div className="app">
      {/* define navber */}

      <Navbar setShowLogin={setShowLogin} />

      {/* define route */}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/order" element={<Placeorder />} />
      </Routes>
    </div>
    <Footer/>
    </>
  );
}

export default App;
