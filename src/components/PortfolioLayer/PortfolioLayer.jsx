import imgi_1_poert1 from "../../assets/images/imgi_1_poert1.png";
import "./PortfolioLayer.css";

export default function PortfolioLayer() {
  return (
    <div className="bg-layer layer hidden fixed z-1 top-0 bottom-0 start-0 end-0 flex justify-center items-center">
      <img src={imgi_1_poert1} alt="" className="w-2xl" />
    </div>
  );
}
