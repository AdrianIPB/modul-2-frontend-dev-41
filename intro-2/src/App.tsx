import heroImg from "./assets/hero.png";
import { Link } from "react-router";

import "./App.css";

function App() {
  return (
    <>
      <h1>Hello man</h1>
      <div className="profileDeco" >My guys I love playing games</div>
      <img src={heroImg}></img>
      <div className="counter">
        <Link to="/profile">Profile Page</Link>{" "}
        {/* Use import { Link } FIRST!! */}
      </div>
      <div className="counter">
        <Link to="/register">Register Page</Link>{" "}
        {/* Use import { Link } FIRST!! */}
      </div>
    </>
  );
}

export default App;
/* Mandatory to export default the function. */
/* function names MUST BE WRITTEN in pascal name */
