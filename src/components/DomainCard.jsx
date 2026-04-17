import React from 'react'

const DomainCard = ({ domain, onClick, isSelected }) => {
  return (
    <div
      className={`p-5 rounded-2xl border transition-all duration-200 
      ${domain.name === "Explore All"
        ? "bg-blue-500 text-white"
        : "bg-white hover:shadow-md"}
      `}
    >
      {/* Tag */}
      <span
        className={`text-xs px-2 py-1 rounded-full 
        ${domain.name === "Explore All"
          ? "bg-white text-blue-500"
          : "bg-gray-100 text-gray-600"}
        `}
      >
        {domain.tag}
      </span>

      {/* Title */}
      <h2 className="text-lg font-semibold mt-3">
        {domain.name}
      </h2>

      {/* Description */}
      <p
        className={`text-sm mt-2 
        ${domain.name === "Explore All"
          ? "text-blue-100"
          : "text-gray-500"}
        `}
      >
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis aliquam suscipit at ut rerum expedita debitis quibusdam exercitationem odit? Nobis sint eveniet labore qui commodi ea, et obcaecati sed adipisci.
      </p>

      {/* Chips */}
      <div className="flex flex-wrap gap-2 mt-3">
        {["BCA", "MCA", "BSc", "MSc"].map((chip, index) => (
          <span
            key={index}
            className={`text-xs px-2 py-1 rounded-full border 
            ${domain.name === "Explore All"
              ? "border-white text-white"
              : "border-gray-300 text-gray-600"}
            `}
          >
            {chip}
          </span>
        ))}
      </div>

      {/* Button */}
      <button
        onClick={onClick}
        className={`mt-5 w-full py-2 rounded-lg text-sm font-medium 
        ${domain.name === "Explore All"
          ? "bg-white text-black"
          : "border text-blue-500"}
        `}
      >
        Continue →
      </button>
    </div>
  )
}

export default DomainCard