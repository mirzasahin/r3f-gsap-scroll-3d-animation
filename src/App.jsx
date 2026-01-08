import { Canvas } from "@react-three/fiber";
import "./App.css";
import { Environment } from "@react-three/drei";
import BoxGeometry from "./Components/BoxGeometry";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

const scrollState = { progress: 0 };

function App() {
  useGSAP(() => {
    ScrollTrigger.create({
      trigger: "scroll-content",
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        scrollState.progress = self.progress;
      },
    });

    return () => ScrollTrigger.killAll();
  }, []);

  return (
    <div className="container">
      <div className="canvas-container">
        <Canvas camera={{ position: [0, 0, -6] }}>
          <Environment preset="city" />
          {/* Light */}
          <ambientLight intensity={0.6} />
          <directionalLight position={[0, 5, -4]} intensity={2} />
          {/* Geometry */}
          <BoxGeometry scrollState={scrollState} />
        </Canvas>
      </div>

      <div className="scroll-content">
        <section className="section">
          <h1>Aşağı kaydır</h1>
          <p>Kutunun hareket etmesini izle!</p>
        </section>

        <section className="section">
          <h2>Bölüm 2</h2>
          <p>Kaydırmaya devam et...</p>
        </section>

        <section className="section">
          <h2>Bölüm 3</h2>
          <p>Neredeyse bitti...</p>
        </section>

        <section className="section">
          <h2>Son</h2>
          <p>Başardın!</p>
        </section>
      </div>
    </div>
  );
}

export default App;
