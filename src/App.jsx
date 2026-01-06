import "./App.css";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Product from "./pages/Product";
import Header from "./Header";
import Home from "./pages/Home";
import About from "./pages/About";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />

        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/products" element={<Product />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
