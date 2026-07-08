import "./App.css";
import HomePage from "./pages/HomePage";
import { Routes, Route } from "react-router-dom";
import CreateProductPage from "./pages/CreateProductPage";
import EditProductPage from "./pages/EditProductPage";
import ViewProductPage from "./pages/ViewProductPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/product/create" element={<CreateProductPage />} />
      <Route path="/product/edit/:productId" element={<EditProductPage />} />
      <Route path="/product/:productId" element={<ViewProductPage />} />
    </Routes>
  );
}

export default App;
