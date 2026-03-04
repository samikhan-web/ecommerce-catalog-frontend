import { useState } from "react";

const FilterSort=({onSearchChange, onCategoryChange, onSortChange})=>{
    const[keyword, setKeyword] = useState("");
    const[category, setCategory]= useState("");
    const[sort, setSort] = useState("");
    return(
           <div className="d-flex flex-wrap justify-content-center gap-2 mb-3">
      <input
        type="text"
        className="form-control w-auto"
        placeholder="Search by name..."
        value={keyword}
        onChange={(e) => {setKeyword(e.target.value); onSearchChange(e.target.value);}}
      />
      <select
        value={category}
        className="form-select w-auto"
        onChange={(e) => {setCategory(e.target.value); onCategoryChange(e.target.value);}}
      >
        <option value="">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Fashion">Fashion</option>
        <option value="Books">Books</option>
      </select>
      <select
        value={sort}
        className="form-select w-auto"
        onChange={(e) => {setSort(e.target.value); onSortChange(e.target.value);}}
      >
        <option value="">Sort by Price</option>
        <option value="asc">Low to High</option>
        <option value="desc">High to Low</option>
      </select>
    </div>
    );
};

export default FilterSort;