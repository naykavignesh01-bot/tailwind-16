import { memo, useState } from "react";

function Hero() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="bg-blue-700 text-white pt-36 pb-24">
      <div className="container mx-auto px-6">

        <div className="flex flex-col items-center text-center">

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
            Build Responsive Layouts
          </h1>

          <div
  style={{ marginTop: "30px" }}
  className="flex flex-col sm:flex-row justify-center items-center gap-6"
>

            <button className="bg-white text-blue-700 font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition duration-300">
              Get Started
            </button>

            <button
              onClick={() => setShowMore((prev) => !prev)}
              className="border-2 border-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-700 transition duration-300"
            >
              {showMore ? "Show Less" : "Learn More"}
            </button>

          </div>

        </div>

        {showMore && (
          <div className="mt-40 max-w-4xl mx-auto bg-white text-gray-700 rounded-2xl shadow-xl p-10 text-center">

            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Why Tailwind CSS?
            </h2>

            <p className="leading-8 mb-5">
              Tailwind CSS is a utility-first framework that helps you build UI
              faster without writing large CSS files.
            </p>

            <p className="leading-8 mb-5">
              Responsive breakpoints like <strong>sm</strong>, <strong>md</strong>,
              <strong> lg</strong>, and <strong>xl</strong> make layouts work on
              mobile, tablet, laptop, and desktop screens.
            </p>

            <p className="leading-8">
              Combined with React, Tailwind CSS helps create reusable,
              maintainable, and high-performance components.
            </p>

          </div>
        )}

      </div>
    </section>
  );
}

export default memo(Hero);