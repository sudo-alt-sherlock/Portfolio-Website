import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My journey <span>&amp;</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>CTF &amp; Competitive Cybersecurity</h4>
                <h5>Main Team: Tripod · Seize Da Flaq (3rd) · IIIT Delhi (12th) · Silverhill · Sea of Secrets · RIFT · IIT Madras</h5>
              </div>
              <h3>CTFs</h3>
            </div>
            <p>
              Competed primarily with my main CTF team <strong>Tripod</strong>{" "}
              across 6 cybersecurity competitions (including Top 10 finishes).
              In Silverhill, worked with WireGuard connectivity, service testing,
              patching, and offensive testing on SecretBin, ArchiveRoom,
              TelemetryHub, KVS-Net, ByteCalc, and BitVault.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Community &amp; Teams</h4>
                <h5>Tripod (Main CTF Team) · SOCS (NST × Rishihood) · Cipher Syndicate · Hack The Hunt 3.0</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Core member of my main CTF team <strong>Tripod</strong> for
              competitive cybersecurity events. Also a member of the Society of
              Cyber Security (SOCS), collaborated with Cipher Syndicate on CTF
              writeups, and contributed to event planning and sponsorship
              outreach for Hack The Hunt 3.0.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Computer Science &amp; AI</h4>
                <h5>Newton School of Technology × Rishihood University</h5>
              </div>
              <h3>SEM 1</h3>
            </div>
            <p>
              First-semester undergraduate in Haryana, India. Currently exploring
              Hack The Box machines, PortSwigger Web Security Academy, Linux,
              networking, Python automation, and digital forensics.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
