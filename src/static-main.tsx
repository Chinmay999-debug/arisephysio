import React, { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";
import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import { Toaster } from "@/components/ui/sonner";
import "./styles.css";

const About = lazy(() => import("@/components/site/About"));
const Doctor = lazy(() => import("@/components/site/Doctor"));
const RoboticSpinal = lazy(() => import("@/components/site/RoboticSpinal"));
const Services = lazy(() => import("@/components/site/Services"));
const Team = lazy(() => import("@/components/site/Team"));
const Gallery = lazy(() => import("@/components/site/Gallery"));
const Reviews = lazy(() => import("@/components/site/Reviews"));
const Appointment = lazy(() => import("@/components/site/Appointment"));
const Footer = lazy(() => import("@/components/site/Footer"));

function App() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <Suspense fallback={null}>
        <About />
        <Doctor />
        <RoboticSpinal />
        <Services />
        <Team />
        <Gallery />
        <Reviews />
        <Appointment />
        <Footer />
      </Suspense>
      <Toaster theme="dark" position="top-center" />
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
