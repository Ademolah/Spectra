import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhySpectra from "./components/WhySpectra";
import HowItWorks from "./components/HowItWorks";
import Auth from "./pages/Auth";
import Dashboard from "./components/Dashboard";
import Deployments from "./pages/Deployments";
// import PrivateRoute from "./pages/protectRoute/PrivateRoutes";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="deployments" element={<Deployments />} />

        <Route path="/" element={
          <>
            <Hero />
            <WhySpectra />
            <HowItWorks />
            <Footer />
          </>
        } />
        <Route path="/auth" element={<Auth />} />
      </Routes>
    </Router>
  );
}

export default App;
