import "./Hero.css";


const Hero = ({ title, subtitle, ctaText }) => {
  return (
    <section className="hero">
      <img
        src="https://placehold.co/1200x400/667eea/ffffff?text=:           :"
        alt="Hero banner"
      />
      <div className="hero-content">
        <h2>{title}</h2>
        <p>{subtitle}</p>
        <button>{ctaText}</button>
      </div>
    </section>
  );
};

export default Hero;
