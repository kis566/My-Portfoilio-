import SmoothScroll from "./components/SmoothScroll";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Cards from "./components/Cards";
import AgenticBuild from "./components/AgenticBuild";
import ScrollReveal from "./components/ScrollReveal";

export default function App() {
  return (
    <SmoothScroll>
      <div className="portfolio">
        <Navbar />
        <Hero />
        <Cards />
        <AgenticBuild />
        <ScrollReveal />
        <footer className="site-footer section-shell" id="contact">
          <div>
            <p className="eyebrow"><span className="section-number">04</span> HAVE A GOOD IDEA?</p>
            <h2>Let’s make it <span>real.</span></h2>
          </div>
          <a className="footer-top-link" href="#home">BACK TO TOP <span aria-hidden="true">↑</span></a>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} KISHAN VERMA</span>
            <span>DESIGNED WITH INTENTION · BUILT WITH CARE</span>
          </div>
        </footer>
      </div>
    </SmoothScroll>
  );
}