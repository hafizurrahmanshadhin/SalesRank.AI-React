import { useState } from "react";

const FilterSidebar = () => {
  const [experience, setExperience] = useState(1);
  const [radius, setRadius] = useState(47);

  return (
    <aside className="w-full max-w-xs md:max-w-sm ">
      <h2 className="text-lg font-semibold mb-4">Filters</h2>

      {/* Department */}
      <div className="mb-4">
        <label className="block mb-1 text-sm font-medium">Department</label>
        <select className="w-full border rounded px-3 py-2">
          <option>Select Department</option>
        </select>
      </div>

      {/* Position */}
      <div className="mb-4">
        <label className="block mb-1 text-sm font-medium">Position</label>
        <select className="w-full border rounded px-3 py-2">
          <option>Select Role/Position</option>
        </select>
      </div>

      {/* Years of Experience */}
      <div className="mb-4">
        <label className="block mb-1 text-sm font-medium">
          Years of Experience
        </label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            value={experience}
            readOnly
            className="w-16 border rounded text-center py-1"
          />
          <button
            type="button"
            onClick={() => setExperience((prev) => Math.max(0, prev - 1))}
            className="px-2 py-1 bg-yellow-300 rounded hover:bg-yellow-400"
          >
            -
          </button>
          <button
            type="button"
            onClick={() => setExperience((prev) => prev + 1)}
            className="px-2 py-1 bg-yellow-300 rounded hover:bg-yellow-400"
          >
            +
          </button>
        </div>
      </div>

      {/* Employment Type */}
      <div className="mb-4">
        <label className="block mb-1 text-sm font-medium">
          Employment Type
        </label>
        <div className="flex flex-col gap-1 text-sm">
          <label>
            <input type="checkbox" defaultChecked /> Full-time
          </label>
          <label>
            <input type="checkbox" defaultChecked /> Part-time
          </label>
          <label>
            <input type="checkbox" /> Contract
          </label>
        </div>
      </div>

      {/* Work Type */}
      <div className="mb-4">
        <label className="block mb-1 text-sm font-medium">Work Type</label>
        <div className="flex flex-col gap-1 text-sm">
          <label>
            <input type="checkbox" defaultChecked /> On-site
          </label>
          <label>
            <input type="checkbox" defaultChecked /> Remote
          </label>
          <label>
            <input type="checkbox" defaultChecked /> Hybrid
          </label>
        </div>
      </div>

      {/* Location */}
      <div className="mb-4">
        <label className="block mb-1 text-sm font-medium">Location</label>
        <select className="w-full border rounded px-3 py-2">
          <option>All Location</option>
        </select>
      </div>

      {/* Radius */}
      <div className="mb-4">
        <label className="block mb-1 text-sm font-medium">
          Radius: {radius} radius
        </label>
        <input
          type="range"
          min="0"
          max="100"
          value={radius}
          onChange={(e) => setRadius(e.target.value)}
          className="w-full"
        />
      </div>

      {/* Salary */}
      <div className="mb-4">
        <label className="block mb-1 text-sm font-medium">Salary</label>
        <select className="w-full border rounded px-3 py-2">
          <option>Select Salary</option>
        </select>
      </div>

      {/* Buttons */}
      <div className="flex flex-col gap-3 mt-6">
        <button className="bg-yellow-400 hover:bg-yellow-500 text-white font-medium py-2 rounded">
          Apply Filter
        </button>
        <button className="bg-gray-200 hover:bg-gray-300 py-2 rounded">
          Reset
        </button>
      </div>
    </aside>
  );
};

export default FilterSidebar;
