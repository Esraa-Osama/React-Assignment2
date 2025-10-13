import "./Footer.css";

export default function Footer() {
  return (
    <div>
      <footer className="bg-secondary text-white text-center py-24 px-16">
        <div className="container">
          <div className="grid sm:grid-cols-3 gap-7">
            <div>
              <h2 className="font-medium mb-2">LOCATION</h2>
              <p className="mb-3">2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
            </div>
            <div>
              <h2 className="font-medium mb-2">AROUND THE WEB</h2>
              <div className="flex justify-center gap-2.5">
                <div className="w-9 h-9 border border-solid border-white rounded-full flex justify-center items-center">
                  <i className="fa-brands fa-facebook"></i>
                </div>
                <div className="w-9 h-9 border border-solid border-white rounded-full flex justify-center items-center">
                  <i className="fa-brands fa-twitter"></i>
                </div>
                <div className="w-9 h-9 border border-solid border-white rounded-full flex justify-center items-center">
                  <i className="fa-brands fa-linkedin-in"></i>
                </div>
                <div className="w-9 h-9 border border-solid border-white rounded-full flex justify-center items-center">
                  <i className="fa-solid fa-globe"></i>
                </div>
              </div>
            </div>
            <div>
              <h2 className="font-medium mb-2">ABOUT FREELANCER</h2>
              <p>
                Freelance is a free to use, licensed Bootstrap theme created by
                Route
              </p>
            </div>
          </div>
        </div>
      </footer>
      <div className="bg-tertiary text-white text-center py-8">
        <p>Copyright © Your Website 2021</p>
      </div>
    </div>
  );
}
