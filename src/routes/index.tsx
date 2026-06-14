import { createFileRoute } from "@tanstack/react-router";
import Header from "#/components/Header";
import Hero from "#/components/Hero";
import About from "#/components/About";
import BestSeller from "#/components/BestSeller";
import NewArrival from "#/components/NewArrival";
import Category from "#/components/Category";
import Products from "#/components/Products";
import Subscribe from "#/components/Subscribe";
import Location from "#/components/Location";
import Footer from "#/components/Footer";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div className="relative min-h-screen w-full bg-[#fbfbfb]">
      <Header />
      <main>
        <Hero />
        <About />
        <BestSeller />
        <NewArrival />
        <Category />
        <Subscribe />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
