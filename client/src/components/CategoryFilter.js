import React from 'react';

function CategoryFilter({ categoryFilter, setCategoryFilter }) {
  const categories = ['Work', 'Personal', 'Shopping', 'Others']; // Example categories

  return (
    <select
      value={categoryFilter}
      onChange={(e) => setCategoryFilter(e.target.value)}
      className="border p-2 rounded mb-6"
    >
      <option value="">All Categories</option>
      {categories.map((cat) => (
        <option key={cat} value={cat}>
          {cat}
        </option>
      ))}
    </select>
  );
}

export default CategoryFilter;
