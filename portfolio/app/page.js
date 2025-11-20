import Image from "next/image";
import styles from "./page.module.css";
import { Bitcount_Grid_Single } from "next/font/google";
import { Jost } from "next/font/google";

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",     // helps prevent layout shifts
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});

const bitcount = Bitcount_Grid_Single({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-bitcount",
  display: "swap",
});

export default function Home() {
  return (
    <div className="landing-page">
      <div className="main-intro">
        <div className="main-intro-welcome">
          <h1 className={jost.variable}>Hello<span>.</span></h1>
          <h1 className={jost.variable}>
            <div className="david-line">
              <hr></hr>
              <p>&nbsp;&nbsp;I'm David</p>
            </div>
          </h1>
          <div className="main-intro-welcome-element-three">
            <h2 className={`${bitcount.variable}`}>Software Developer</h2>
          </div>
        </div>
        <div className="main-intro-photo">
          <img src="pfp.png"></img>
        </div>
      </div>

      <div className="skills-to-build-this-portfolio">
        <ul>
          <li className={jost.variable}>HTML5</li>
          <li className={jost.variable}>CSS</li>
          <li className={jost.variable}>Javascript</li>
          <li className={jost.variable}>React</li>
          <li className={jost.variable}>Next.js</li>
          <li className={jost.variable}>Git</li>
          <li className={jost.variable}>Github</li>
        </ul>
      </div>

      <div className="landing-page-about-me">
        <div className="types-of-development-container">
          <ul className="types-of-development">
            <li className={jost.variable}><span>&nbsp;<img src="ai.png"/>&nbsp;</span>AI Developer</li>
            <li className={jost.variable}><span>&nbsp;<img src="programming.png"/>&nbsp;</span>Web Developer</li>
            <li className={jost.variable}><span>&nbsp;<img src="layers.png"/>&nbsp;</span>Full Stack Engineer</li>
          </ul>
        </div>
        <div className="landing-page-about-me-description">
          <div className="landing-page-about-me-container">
            <h1 className={jost.variable}>About me</h1>
            <p className={jost.variable}>
              I discovered coding in high school, and it ignited my passion for learning, problem-solving, and creating 
              meaningful solutions. What started as curiosity soon became a lifelong pursuit to build software that makes life simpler, 
              smarter, and more enjoyable. Through every project, I aim to combine creativity and technology to bring ideas to life, 
              inspire others to chase their goals, and give back to the community that shaped me.
            </p>
          </div>
          <div className="landing-page-achievements">
            <ul className="landing-page-achievements-list">
              <li className={jost.variable}>Project Counter</li>
              <li className={jost.variable}>Degree</li>
              <li className={jost.variable}>Years of Experience</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="landing-page-contact">
        <div className="projects">
          <h2>Projects</h2>
        </div>
        <div className="landing-page-message-me">
          <form
            action="https://formspree.io/f/mqayrnzo"
            method="POST"
            className="contact-form"
          >
            <h2>Contact Me</h2>
            <input type="text" name="name" placeholder="Your Name" required />
            <input type="email" name="email" placeholder="Your Email" required />
            <textarea name="message" placeholder="Your Message" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}