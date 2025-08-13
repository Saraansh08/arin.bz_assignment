import React from 'react';

const FilterBar = ({ filters, onChange, onReset }) => {
  return (
    <form className="filter-bar">
      <div>
        <label className="filter-label">Campaign Name</label>
        <input
          type="text"
          name="name"
          value={filters.name || ''}
          onChange={onChange}
          className="filter-input"
          placeholder="Search by name"
        />
      </div>
      <div>
        <label className="filter-label">Start Date</label>
        <input
          type="date"
          name="startDate"
          value={filters.startDate || ''}
          onChange={onChange}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
        />
      </div>
      <div>
        <label className="filter-label">End Date</label>
        <input
          type="date"
          name="endDate"
          value={filters.endDate || ''}
          onChange={onChange}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
        />
      </div>
      <div className="filter-actions">
        <button
          type="button"
          onClick={onReset}
          className="filter-reset-btn"
        >
          Reset
        </button>
      </div>
    </form>
  );
};

export default FilterBar;
