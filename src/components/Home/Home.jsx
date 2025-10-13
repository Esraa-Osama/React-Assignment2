import "@fortawesome/fontawesome-free/css/all.min.css";
import "./Home.css";
import WhiteDecoration from "../WhiteDecoration/WhiteDecoration";
import avataaars from "../../assets/images/avataaars.svg";

export default function Home() {
  return (
    <section className="bg-main text-white pt-36 pb-14">
      <div className="container">
        <div className="flex flex-col justify-center items-center">
          <figure>
            <img src={avataaars} alt="" className="w-5/6 mx-auto" />
          </figure>
          <h1 className="pt-8 font-bold">START FRAMEWORK</h1>
          <WhiteDecoration />
          <p className="pt-4">Graphic Artist - Web Designer - Illustrator</p>
        </div>
      </div>
    </section>
  );
}
