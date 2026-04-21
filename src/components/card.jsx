import React from "react";

const Card = ({ title, description, buttonText }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 w-72">
      <h2 className="text-xl font-bold mb-3">{title}</h2>

      <p className="text-gray-600 mb-4">
        {description}
      </p>

      <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
        {buttonText}
      </button>
    </div>
  );
};

export default Card;