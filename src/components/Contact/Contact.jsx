import DarkDecoration from "../DarkDecoration/DarkDecoration";
import "./Contact.css";

export default function Contact() {
  return (
    <section className="text-secondary pt-32 pb-12">
      <div className="container">
        <div className="flex flex-col items-center">
          <h1 className="font-bold mb-2 text-center">CONTACT SECTION</h1>
          <DarkDecoration />
        </div>
        <form className="mt-24">
          <div>
            <input
              type="text"
              name="userName"
              placeholder="  userName"
              className="w-1/2 block mx-auto mb-9 py-4 border-0 shadow-sm"
            />
          </div>
          <div>
            <input
              type="number"
              name="userAge"
              placeholder="  userAge"
              className="w-1/2 block mx-auto mb-9 py-4 border-0 shadow-sm"
            />
          </div>

          <div>
            <input
              type="email"
              name="userEmail"
              placeholder="  userEmail"
              className="w-1/2 block mx-auto mb-9 py-4 border-0 shadow-sm"
            />
          </div>

          <div>
            <input
              type="password"
              name="userPassrowd"
              placeholder="  userPassrowd"
              className="w-1/2 block mx-auto mb-9 py-4 border-0 shadow-sm"
            />
          </div>

          <div>
            <button className="bg-main text-white border-0 rounded-[0.5rem] px-3 py-2 relative start-1/4">
              Send Messgae
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
