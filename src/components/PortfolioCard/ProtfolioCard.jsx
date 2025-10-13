import "./ProtfolioCard.css";

export default function ProtfolioCard(props) {
  return (
    <div>
      <figure className="portfolioImage relative mb-0 group">
        <img src={props.imagePath} alt="" className="rounded-lg w-full" />
        <div className="bg-overlay rounded-lg absolute opacity-0 group-hover:opacity-100 transition-all duration-500 top-0 bottom-0 start-0 end-0 flex justify-center items-center">
          <i className="fa-solid fa-plus text-white text-size4"></i>
        </div>
      </figure>
    </div>
  );
}
