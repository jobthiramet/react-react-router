import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

function ViewProductPage() {
  const { productId } = useParams();

  const [product, setProduct] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const getProducts = async (productId) => {
      setIsLoading(true);
      setIsError(false);

      try {
        const response = await axios.get(
          `http://localhost:4001/products/${productId}`,
        );
        setProduct(response.data.data);
      } catch (error) {
        console.log(error);
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };
    getProducts(productId);
  }, [productId]);

  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        <h2>{product.name}</h2>
        <p>{product.price}</p>
        <p>{product.description}</p>
      </div>
      <Link className="btn" to="/">
        Back to Home
      </Link>
    </div>
  );
}

export default ViewProductPage;
