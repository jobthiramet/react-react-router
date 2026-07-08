import EditProductForm from "../components/EditProductForm";
import { Link } from "react-router-dom";

function EditProductPage() {
  return (
    <div>
      <h1>Edit Product Page</h1>
      <EditProductForm />
      <Link className="btn" to="/">
        Back to Home
      </Link>
    </div>
  );
}

export default EditProductPage;
