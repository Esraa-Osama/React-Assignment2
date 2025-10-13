import { useEffect, useState } from "react";
import DarkDecoration from "../DarkDecoration/DarkDecoration";
import imgi_1_poert1 from "../../assets/images/imgi_1_poert1.png";
import imgi_2_port2 from "../../assets/images/imgi_2_port2.png";
import imgi_3_port3 from "../../assets/images/imgi_3_port3.png";
import "./Portfolio.css";
import ProtfolioCard from "../PortfolioCard/ProtfolioCard";
import PortfolioLayer from "../PortfolioLayer/PortfolioLayer";

export default function Portfolio() {
  const [imageSrc, setimageSrc] = useState([
    imgi_1_poert1,
    imgi_2_port2,
    imgi_3_port3,
    imgi_1_poert1,
    imgi_2_port2,
    imgi_3_port3,
  ]);

  useEffect(() => {
    const figureList = document.querySelectorAll(".portfolioImage");
    const layer = document.querySelector(".layer");
    figureList.forEach(function (figure) {
      figure.addEventListener("click", function (e) {
        layer.classList.replace("hidden", "block");
        layer.children[0].setAttribute(
          "src",
          e.currentTarget.children[0].getAttribute("src")
        );
      });
    });
    layer.addEventListener("click", function (e) {
      if (e.target.tagName === "IMG") {
        e.stopPropagation();
        return;
      }
      layer.classList.replace("block", "hidden");
    });
  }, []);

  return (
    <section className="text-secondary text-center pt-32 pb-8">
      <div className="container">
        <div className="flex flex-col items-center">
          <h1 className="text-size1 font-bold">PORTFOLIO COMPONENT</h1>
          <DarkDecoration />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 pt-5 gap-14 px-20">
            {imageSrc.map(function (path, idx) {
              return <ProtfolioCard key={idx} imagePath={[path]} />;
            })}
          </div>
        </div>
      </div>
      <PortfolioLayer />
    </section>
  );
}
