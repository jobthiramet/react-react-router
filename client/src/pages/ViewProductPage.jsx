import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

function ViewProductPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getProduct = async () => {
      try {
        setIsError(false);
        setIsLoading(true);
        const result = await axios(
          `http://localhost:4001/products/${productId}`
        );
        setProduct(result.data.data);
        setIsLoading(false);
      } catch (error) {
        setIsError(true);
        setIsLoading(false);
      }
    };

    getProduct();
  }, [productId]);

  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        {isLoading ? <p>Loading ....</p> : null}
        {isError ? <p>Request failed</p> : null}
        {product ? (
          <>
            <h2>Name : {product.name}</h2>
            <p>{product.price} THB</p>
            <p>{product.description}</p>
          </>
        ) : null}
      </div>
      <Link to="/">
        <button>Back to Home</button>
      </Link>
    </div>
  );
}

export default ViewProductPage;
