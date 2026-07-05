import { memo } from "react";
import Card from "./Card";

const cardData = [
  {
    id: 1,
    title: "Fast Performance",
    shortDescription: "Build fast and optimized websites.",
    fullDescription: "Tailwind CSS helps create fast UI.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800",
  },
  {
    id: 2,
    title: "Responsive Design",
    shortDescription: "Works on all screens.",
    fullDescription: "Responsive layouts with Tailwind.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
  },
  {
    id: 3,
    title: "Reusable Components",
    shortDescription: "Reusable React components.",
    fullDescription: "Better structure and reuse.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
  },
  {
    id: 4,
    title: "Modern UI",
    shortDescription: "Clean design system.",
    fullDescription: "Modern UI with Tailwind.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
  },
];

function CardSection() {
  return (
    <section className="bg-gray-100 py-40">

  <h2 style={{ marginTop: "40px" }}
    className="text-4xl font-bold text-center text-gray-800">
    Our Features
  </h2>

  <div style={{ marginTop: "40px" }}
    className="container mx-auto px-6 pt-20">
    <div className="flex flex-wrap justify-center gap-6">
      {cardData.map((card) => (
        <Card key={card.id} {...card} />
      ))}
    </div>
  </div>

    </section>
  );
}

export default memo(CardSection);