// File: src/Components/Layout/Form/CategoryForm.js

import React from "react";

const CategoryForm = ({ handleSubmit, value, setValue }) => {
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Enter category"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        required
      />

      <button type="submit" className="btn btn-primary">
        Submit
      </button>
    </form>
  );
};

export default CategoryForm;
