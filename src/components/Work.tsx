import "./styles/Work.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const technicalWork = [
  {
    title: "Silverhill CTF",
    category: "Team Infrastructure & Attack/Defense",
    tools: "WireGuard, Service Testing, Patching, SecretBin, BitVault",
    description:
      "Competed with my main CTF team Tripod in a team-based cybersecurity competition using WireGuard connectivity. Tested live services (SecretBin, ArchiveRoom, TelemetryHub, KVS-Net, ByteCalc, BitVault), patched vulnerabilities, and ran offensive checks.",
  },
  {
    title: "C3 Quorum",
    category: "Cryptography Challenge",
    tools: "Python, Cryptographic Analysis, Logical Deduction",
    description:
      "Analyzed quorum-based cryptographic constraints and broke the problem into verifiable mathematical conditions using Python scripts to recover the target secret.",
  },
  {
    title: "RSA Shared Prime Recovery",
    category: "Cryptography Challenge",
    tools: "Python, Euclidean GCD, RSA Factorization",
    description:
      "Demonstrated how two RSA moduli sharing a common prime factor can be factored via Euclidean GCD, deriving the private exponent to decrypt the challenge ciphertext.",
  },
  {
    title: "Disk Image Forensics",
    category: "Digital Forensics & Flag Recovery",
    tools: "Kali Linux, Linux, File System Investigation",
    description:
      "Investigated raw disk images, partition layouts, and file system structures to locate hidden artifacts and recover flags while preserving forensic evidence integrity.",
  },
  {
    title: "HTB Appointment",
    category: "Practical Penetration Testing",
    tools: "Hack The Box, Nmap, Service Enumeration",
    description:
      "Conducted structured port and service enumeration with Nmap on Hack The Box, analyzed web login behavior, and tested authentication handling.",
  },
  {
    title: "PortSwigger Academy Labs",
    category: "Web Application Security",
    tools: "Burp Suite, Path Traversal, API Security Testing",
    description:
      "Practiced intercepting and modifying HTTP requests in Burp Suite to investigate path traversal vulnerabilities, parameter validation gaps, and API security.",
  },
];

const Work = () => {
  useGSAP(() => {
    function getTranslateX(): number {
      const box = document.getElementsByClassName("work-box");
      const container = document.querySelector(".work-container");
      if (!box.length || !container || !box[0].parentElement) return 0;
      const rectLeft = container.getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement.getBoundingClientRect().width;
      const padding = parseInt(window.getComputedStyle(box[0]).padding) / 2;
      return Math.max(0, rect.width * box.length - (rectLeft + parentWidth) + padding);
    }

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: () => `+=${getTranslateX()}`,
        scrub: true,
        pin: true,
        pinSpacing: true,
        invalidateOnRefresh: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: () => -getTranslateX(),
      ease: "none",
    });

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);

    return () => {
      clearTimeout(refreshTimer);
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {technicalWork.map((item, index) => (
            <div className="work-box" key={item.title}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.category}</p>
                  </div>
                </div>
                <h4>Tools and focus</h4>
                <p>{item.tools}</p>
              </div>
              <div className="work-desc-box">
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
