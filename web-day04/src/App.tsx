import "./App.css";
import { Link } from "react-router";

function App() {
  return (
    <>
      <section className="home-section">
        {/* Using tailwindcss class for h1 */}
        <h1 className="text-red-500 text-[30px] bg-[#5b5b5b]">
          Welcome To My Web
        </h1>
        <div className="home-header">Still in development</div>
        {/* sm, md, lg [web size] | p, pt, pr, pb, pl [padding top,right,bottom,left] | */}
        {/* m, mt, mr, mb, ml [margin top, rigt, bottom, left] */}
        <h1 className="sm:text-green-400 md:text-4x1">Misty</h1>
        <div id="home-buttons" className="bg-red-500 pl-5 pt-5 pb-5 pr-10">
          <div id="profile-button" className="counter">
            <Link to="/profile">Profile Page</Link>{" "}
            {/* Use import { Link } FIRST!! */}
          </div>
          <div id="register-button" className="counter">
            <Link to="/register">Register Page</Link>{" "}
            {/* Use import { Link } FIRST!! */}
          </div>
        </div>
      </section>

      {/* Using DaisyUI templates */}
     
        <div className="fab end-auto start-4">
          {/* a focusable div with tabIndex is necessary to work on all browsers. role="button" is necessary for accessibility */}
          <div
            tabIndex={0}
            role="button"
            className="btn btn-lg btn-circle btn-primar"
          >
            Click
          </div>

          {/* buttons that show up when FAB is open */}
          <button className="btn btn-lg btn-circle text-[15px]">Profile</button>
          <button className="btn btn-lg btn-circle text-[10px]">
            Register
          </button>
          <button className="btn btn-lg btn-circle text-[15px]">Quit</button>
        </div>
  
    </>
  );
}

export default App;
