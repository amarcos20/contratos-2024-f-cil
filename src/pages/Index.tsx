import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ContractsSection from "@/components/ContractsSection";
import CategoriesSection from "@/components/CategoriesSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <ContractsSection />
        <CategoriesSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
