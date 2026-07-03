import ViewProductPage from "./pages/ViewProductPage";
import CreateProductPage from "./pages/CreateProductPage";
import EditProductPage from "./pages/EditProductPage";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/product/create" element={<CreateProductPage />} />
        <Route path="/product/view/:productId" element={<ViewProductPage />} />
        <Route path="/product/edit/:productId" element={<EditProductPage />} />
        <Route path="*" element={<div>Not Found Page</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;