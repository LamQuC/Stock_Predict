import React from "react";
import Banner from "../components/Banner/Banner.js";
import Navigation from "../components/Navigation.js";
import Crypto from "./Crypto.js";
import ForexWidget from "./ForexWidget.js";

const Homepage = () => {
  return (
    <main>
      <div style={{ marginBottom: 20 }}> 
        <Banner />
      </div>
      <div style={{ marginBottom: 20 }}>
        <Navigation />
      </div>
      <div className="flex justify-center">
        <Crypto />
      </div>
    </main>
  );
};

export default Homepage;
