import ImageCarousel from "./ImageCarousel";

const SAMPLE_IMAGES = [
  {
    src: "/images/slide-1.svg",
    alt: "Alpine sunrise over mountain peaks",
    caption: "01 — Alpine Sunrise",
  },
  {
    src: "/images/slide-2.svg",
    alt: "Ocean waves under a twilight sky",
    caption: "02 — Ocean Twilight",
  },
  {
    src: "/images/slide-3.svg",
    alt: "Layered pine forest silhouette at dusk",
    caption: "03 — Misty Forest",
  },
  {
    src: "/images/slide-4.svg",
    alt: "Desert dunes glowing at golden hour",
    caption: "04 — Golden Dunes",
  },
];

function App() {
  return (
    <main
      style={{
        minHeight: "100vh",
        boxSizing: "border-box",
        padding: "2rem 1rem",
        backgroundColor: "#f8fafc",
        color: "#0f172a",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div style={{ maxWidth: "760px", margin: "0 auto" }}>
        <h1 style={{ textAlign: "center", marginBottom: "0.35rem" }}>
          Ex.05 — Image Carousel in React using Hooks
        </h1>
        <p style={{ textAlign: "center", color: "#475569", marginTop: 0 }}>
          Built with <code>useState</code>, <code>useEffect</code>, and{" "}
          <code>useCallback</code>
        </p>
        <ImageCarousel images={SAMPLE_IMAGES} autoPlayInterval={3000} />
      </div>
    </main>
  );
}

export default App;
