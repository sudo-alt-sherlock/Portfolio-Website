import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              GARVI
              <br />
              <span>BHATIA</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>A Curious</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">CTF Player</div>
              <div className="landing-h2-2">CS &amp; AI Student</div>
            </h2>
            <h2>
              <div className="landing-h2-info">In Forensics</div>
              <div className="landing-h2-info-1">In Cybersecurity</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
