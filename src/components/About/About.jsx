import "./About.css";
import WhiteDecoration from "../WhiteDecoration/WhiteDecoration";

export default function About() {
  return (
    <section className="bg-main text-white pt-64 pb-40 px-52">
      <div className="container">
        <div className="flex flex-col justify-center items-center">
          <h1 className="font-bold mb-2 text-center">ABOUT COMPONENT</h1>
          <WhiteDecoration />
          <div className="grid md:grid-cols-2 gap-7 mt-4">
            <div>
              <p>
                Freelancer is a free bootstrap theme created by Route. The
                download includes the complete source files including HTML, CSS,
                and JavaScript as well as optional SASS stylesheets for easy
                customization.
              </p>
            </div>
            <div>
              <p>
                Freelancer is a free bootstrap theme created by Route. The
                download includes the complete source files including HTML, CSS,
                and JavaScript as well as optional SASS stylesheets for easy
                customization.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
