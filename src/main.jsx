import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import { ProductContext } from "./contextApi/ProductContext.jsx";
import { CartContext } from "./contextApi/CartContext.jsx";
import Home from "./pages/Home.jsx";

createRoot(document.getElementById("root")).render(
      <CartContext>
  <BrowserRouter>
    <ProductContext>
       <App />
       {/* <Home /> */}
    </ProductContext>
  </BrowserRouter>
      </CartContext>
)
