/* Importing style from a module .css file to this file*/
import ProfileStyle from "./profile.module.css";

/* Importing react-router link when using <Link> tag in the specific file. */
import { Link } from "react-router";

/* Importing a prop */
import Button from "../ui/Button";

export default function ProfileRegister() {
  return (
    <>
      <section className="reg-section">
        <div className="reg-container">
          {/* Title/Content Layout  */}
          <div className="reg-content">
            <h1 className={`${ProfileStyle.second} ${ProfileStyle.third}`}>
              REGISTER
            </h1>

            <div id="reg-input">
              <div className="reg-name text-[#000000]">
                name :________________
              </div>
              <div className="reg-email text-[#000000]">
                email :________________
              </div>
              <div className="reg-pass text-[#000000]">
                password :________________
              </div>
            </div>
            <div id="reg-return-button" className="counter">
              <Link to="/">Return</Link>
            </div>
            <Button text="Sign in" backgroundColor="#6B6B6B" />
          </div>
        </div>
      </section>

      <section className="bg-[#000000]">
        <h1 className="text-3xl">DaisyUI Test</h1>
      </section>
    </>
  );
}
