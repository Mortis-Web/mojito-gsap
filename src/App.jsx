import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import HomePage from "./pages/HomePage";
import { Route, Routes } from "react-router-dom";
gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
  );
};

export default App;
