import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles/BeyondTerminal.css";

gsap.registerPlugin(ScrollTrigger);

interface BeyondTerminalProps {
  onBack: () => void;
}

const BeyondTerminal = ({ onBack }: BeyondTerminalProps) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const scroller = wrapperRef.current;
    if (!scroller) return;

    const ctx = gsap.context(() => {
      gsap.from(".beyond-hero-anim", {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".beyond-reveal").forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            scroller,
            start: "top 85%",
            once: true,
          },
        });
      });

      gsap.from(".beyond-card", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".beyond-card-grid",
          scroller,
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".beyond-value-card", {
        scale: 0.94,
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".beyond-values-grid",
          scroller,
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".beyond-timeline-item", {
        x: -24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".beyond-timeline",
          scroller,
          start: "top 85%",
          once: true,
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const story = [
    "I am Garvi Bhatia, a Computer Science and Artificial Intelligence undergraduate at Newton School of Technology × Rishihood University.",
    "I am someone driven by curiosity. I enjoy understanding how things work, questioning what I see and exploring problems until I understand what's happening beneath the surface.",
    "My interest in cybersecurity connects naturally with my fascination for investigation, digital forensics, detective work and analytical thinking.",
    "I am still at the beginning of my journey, exploring different fields, learning through experimentation and discovering where my interests can take me.",
  ];

  const interests = [
    {
      title: "Sherlock Holmes & Detective Fiction",
      tag: "Observation & Deduction",
      description:
        "I have a strong interest in Sherlock Holmes, detective stories, investigative thinking, logical reasoning and solving mysteries.",
    },
    {
      title: "Martial Arts",
      tag: "Karate · 12 Gold Medals",
      description:
        "Karate has been an important part of my life. I have earned 12 gold medals, including a national gold medal. It has helped develop discipline, competitive spirit and persistence.",
    },
    {
      title: "Gaming",
      tag: "Elden Ring & Exploration",
      description:
        "I enjoy gaming, especially titles like Elden Ring. Gaming is one of my ways to explore challenging worlds and unwind.",
    },
    {
      title: "Reading and Exploration",
      tag: "New Ideas",
      description:
        "I enjoy discovering new ideas, learning about different subjects and exploring topics that challenge the way I think.",
    },
  ];

  const values = [
    {
      title: "Curiosity",
      desc: "I like understanding the why behind things.",
    },
    {
      title: "Analytical Thinking",
      desc: "I enjoy breaking complicated problems into smaller pieces.",
    },
    {
      title: "Persistence",
      desc: "I like working through difficult challenges.",
    },
    {
      title: "Competitiveness",
      desc: "I enjoy testing myself and improving.",
    },
    {
      title: "Exploration",
      desc: "I am always interested in discovering something new.",
    },
  ];

  const journey = [
    "Developing an interest in investigation, forensics and problem-solving.",
    "Building an academic foundation in science and computer science.",
    "Exploring cybersecurity through practical labs and CTF challenges.",
    "Joining the Computer Science and AI programme at Newton School of Technology × Rishihood University.",
    "Participating in cybersecurity competitions with my main CTF team Tripod and earning competitive placements.",
    "Continuing to explore cybersecurity, digital forensics and AI.",
  ];

  return (
    <div className="beyond-wrapper" ref={wrapperRef}>
      <div className="beyond-glow-1" aria-hidden="true" />
      <div className="beyond-glow-2" aria-hidden="true" />

      <div className="beyond-topbar">
        <button
          type="button"
          className="beyond-back-btn"
          onClick={onBack}
          data-cursor="disable"
        >
          ← Back to Portfolio
        </button>
        <span className="beyond-topbar-tag">GARVI BHATIA</span>
      </div>

      <div className="beyond-container section-container">
        <header className="beyond-header">
          <p className="beyond-eyebrow beyond-hero-anim">PERSONAL PERSPECTIVE</p>
          <h1 className="beyond-hero-anim">
            Beyond the <span>Terminal</span>
          </h1>
          <p className="beyond-lead beyond-hero-anim">
            The person behind the screen — curiosity, deduction, martial arts, and
            the mindset that shapes how I learn.
          </p>
        </header>

        <section className="beyond-block beyond-reveal">
          <h2>
            My <span>Story</span>
          </h2>
          <div className="beyond-prose">
            {story.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        <section className="beyond-block beyond-reveal">
          <h2>
            Beyond <span>Technology</span>
          </h2>
          <div className="beyond-card-grid">
            {interests.map((item) => (
              <div className="beyond-card" key={item.title}>
                <span className="beyond-card-tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="beyond-block beyond-reveal">
          <h2>
            How I <span>Think</span>
          </h2>
          <div className="beyond-values-grid">
            {values.map((val) => (
              <div className="beyond-value-card" key={val.title}>
                <h3>{val.title}</h3>
                <p>{val.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="beyond-block beyond-reveal">
          <h2>
            My <span>Journey</span>
          </h2>
          <div className="beyond-timeline">
            {journey.map((step, i) => (
              <div className="beyond-timeline-item" key={i}>
                <span className="beyond-step-num">0{i + 1}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="beyond-block beyond-reveal">
          <blockquote className="beyond-quote">
            <span className="beyond-card-tag">What Drives Me</span>
            <p>
              &ldquo;I don&apos;t think curiosity should have boundaries. Whether
              it&apos;s understanding a vulnerability, investigating a digital
              artifact, solving a complex problem or exploring an entirely new
              subject, I enjoy the process of figuring things out.&rdquo;
            </p>
            <p>
              &ldquo;I&apos;m still learning, still experimenting and still
              discovering what I&apos;m capable of building.&rdquo;
            </p>
          </blockquote>
        </section>

        <section className="beyond-block beyond-reveal">
          <h2>
            Personal <span>Gallery</span>
          </h2>
          <div className="beyond-gallery-grid">
            <div className="beyond-gallery-slot">
              <span>Karate &amp; National Gold Medal</span>
              <small>Gallery slot ready</small>
            </div>
            <div className="beyond-gallery-slot">
              <span>CTF &amp; Campus Moments</span>
              <small>Gallery slot ready</small>
            </div>
            <div className="beyond-gallery-slot">
              <span>Notes &amp; Reading</span>
              <small>Gallery slot ready</small>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default BeyondTerminal;
