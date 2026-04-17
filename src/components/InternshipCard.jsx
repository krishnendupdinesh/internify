import React from 'react'

const InternshipCard = ({ item }) => {
  return (
    <div className="p-5 rounded-2xl shadow bg-white">
      <h3 className="font-semibold text-lg">{item.title}</h3>

      <p className="text-sm text-gray-600 mt-2">
        {item.description.length > 100
          ? item.description.slice(0, 100) + "..."
          : item.description}
      </p>

      <div className="mt-3 text-sm">
        <p>Duration: {item.durationInDays} days</p>
        <p className="font-medium">₹{item.pricing}</p>
      </div>
    </div>
  )
}

export default InternshipCard