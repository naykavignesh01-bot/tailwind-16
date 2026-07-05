import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CardSection from "./components/CardSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      
      <Navbar />

      <main className="flex-1">
        <Hero />
        <CardSection />
      </main>

      <Footer />

    </div>
  );
}

export default App;