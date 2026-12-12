import { CartProvider } from "./context/CartContext";
import ProductList from "./components/ProductList";
import CartPanel from "./components/CartPanel";
import "./App.css";

function App() {
  return (
    <CartProvider>
      <div className="shop-app">
        <header className="shop-header">
          <h1>Online Shopping Cart</h1>
          <p>State management with React Context API &amp; useReducer</p>
        </header>

        <main className="shop-layout">
          <ProductList />
          <CartPanel />
        </main>
      </div>
    </CartProvider>
  );
}

export default App;