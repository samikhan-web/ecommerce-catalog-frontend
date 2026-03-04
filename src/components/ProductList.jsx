import React, { useState, useEffect } from "react";
import API from "../api/api";
import ProductCard from "./ProductCard";
import FilterSort from "./FilterSort";
import Pagination from "./Pagination";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

  const limit = 8;

  const fetchProducts = async () => {
    try {
      const { data } = await API.get("/products", {
        params: { page, limit, keyword, category, sort },
      });
      setProducts(data.products);
      setPages(data.pages);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [page, keyword, category, sort]);

  return (
    <div className="container my-4">
      <FilterSort
        onSearchChange={(val) => { setKeyword(val); setPage(1); }}
        onCategoryChange={(val) => { setCategory(val); setPage(1); }}
        onSortChange={(val) => { setSort(val); setPage(1); }}
      />

      <div className="row mt-4">
        {products.length > 0 ? (
          products.map((product) => <ProductCard key={product._id} product={product} />)
        ) : (
          <div className="col-12 text-center text-muted">
            No products found 😔
          </div>
        )}
      </div>

      <Pagination page={page} pages={pages} onPageChange={setPage} />
    </div>
  );
};

export default ProductList;