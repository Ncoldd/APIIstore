import Hero from "../components/Hero";

const HomePage = () => {
  return (
    <div>
      <Hero
        title="Welcome to Component Corner"
        subtitle="Quality tech. Clean components. No nonsense."
        ctaText="Shop Now"
      />

      <section style={{ padding: "40px", textAlign: "center" }}>
        <h2>Why Shop With Us?</h2>
        <p>
          Curated tech. Enhanced with magic. Crafted with care.
        </p>
      </section>
    </div>
  );
};

export default HomePage;
