import ProductList from "./components/ProductList";
import React from "react";

function App() {
  return (
    <div className="App">
      <div className="container">
        <h1 className="text-center">E-commerce Product Catalog</h1>
        <ProductList />
      </div>
    </div>
  );
}

export default App;