import { memo, useState } from "react";

function Card({ title, image, shortDescription, fullDescription }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-lg w-[260px] overflow-hidden flex flex-col">

      <img
        src={image}
        alt={title}
        className="w-full h-40 object-cover"
      />

      <div className="p-5 text-center flex flex-col flex-1">

        <h3 className="text-xl font-bold text-gray-800">
          {title}
        </h3>

        <p className="text-sm text-gray-600 mt-4 leading-6 flex-1">
          {expanded ? fullDescription : shortDescription}
        </p>

        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-6 w-full bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all duration-200 text-white px-4 py-2 rounded-lg font-medium"
        >
          {expanded ? "Show Less" : "Read More"}
        </button>

      </div>
    </div>
  );
}

export default memo(Card);