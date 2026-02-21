import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BuildingProcess from "@/components/BuildingProcess";
import ProjectsGallery from "@/components/ProjectsGallery";
import ServicesList from "@/components/ServicesList";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <Navbar />
      <Hero />
      <BuildingProcess />
      <ServicesList />
      <ProjectsGallery />
      <Footer />
    </main>
  );
}
