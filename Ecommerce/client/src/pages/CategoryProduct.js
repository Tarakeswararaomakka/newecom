import React, { useState, useEffect } from "react";
import Layout from "../Components/Layout/Layout";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const CategoryProduct = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState({}); // Corrected to object

  useEffect(() => {
    if (slug) getProductsByCategory();
  }, [slug]);

  const getProductsByCategory = async () => {
    try {
      const { data } = await axios.get(
        `/api/v1/product/product-category/${slug}`
      );

      // FIX
      setProducts(data?.products || []);
      setCategory(data?.category || {});
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Layout>
      <div className="container mt-3 category">
        <h4 className="text-center">
          Category : {category?.name || "Not Found"}
        </h4>
        <h6 className="text-center">{products?.length} results found</h6>

        <div className="row mt-4">
          <div className="col-md-10 offset-md-1">
            <div className="d-flex flex-wrap">
              {products.length > 0 ? (
                products.map((p) => (
                  <div
                    className="card m-2"
                    style={{ width: "18rem" }}
                    key={p._id}
                  >
                    <img
                      src={`/api/v1/product/product-photo/${p._id}`}
                      className="card-img-top"
                      alt={p.name}
                    />

                    <div className="card-body">
                      <h5 className="card-title">{p.name}</h5>
                      <p className="card-text">
                        {p.description.substring(0, 60)}...
                      </p>

                      <h6 className="card-title">
                        ₹{p.price.toLocaleString("en-IN")}
                      </h6>

                      <button
                        className="btn btn-primary"
                        onClick={() => navigate(`/product/${p.slug}`)}
                      >
                        More Details
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <h6 className="text-center">
                  No products found in this category
                </h6>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CategoryProduct;
