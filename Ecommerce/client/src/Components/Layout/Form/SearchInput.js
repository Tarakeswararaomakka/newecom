// import React from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { useSearch } from "../../../context/Search";

// const SearchInput = () => {
//   const [values, setValues] = useSearch();
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!values.keyword.trim()) return;

//     try {
//       const { data } = await axios.get(
//         `/api/v1/product/search/${values.keyword}`
//       );

//       setValues({
//         ...values,
//         results: data.products,
//       });

//       navigate("/search");
//     } catch (error) {
//       console.log("Search Error:", error);
//     }
//   };

//   return (
//     <form className="d-flex" onSubmit={handleSubmit}>
//       <input
//         type="search"
//         className="form-control"
//         placeholder="Search products..."
//         value={values.keyword}
//         onChange={(e) =>
//           setValues({
//             ...values,
//             keyword: e.target.value,
//           })
//         }
//       />
//       <button className="btn btn-outline-success" type="submit">
//         Search
//       </button>
//     </form>
//   );
// };

// export default SearchInput;


import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useSearch } from "../../../context/Search";

const SearchInput = () => {
  const [values, setValues] = useSearch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!values.keyword.trim()) return;

    try {
      const { data } = await axios.get(
        `/api/v1/product/search/${encodeURIComponent(values.keyword)}`
      );

      setValues({ ...values, results: data.products });

      navigate("/search");
    } catch (error) {
      console.log("Search error:", error);
    }
  };

  return (
    <form className="d-flex" onSubmit={handleSubmit}>
      <input
        type="search"
        className="form-control"
        placeholder="Search products..."
        value={values.keyword}
        onChange={(e) => setValues({ ...values, keyword: e.target.value })}
      />
      <button className="btn btn-outline-success" type="submit">
        Search
      </button>
    </form>
  );
};

export default SearchInput;
