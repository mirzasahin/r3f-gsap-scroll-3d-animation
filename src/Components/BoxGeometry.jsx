import { MeshTransmissionMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

const BoxGeometry = ({ scrollState }) => {
  const meshRef = useRef();

  useFrame(() => {
    if (meshRef.current) {
      // Progress ile kutuyu anime et.
      meshRef.current.rotation.x = scrollState.progress * Math.PI * 2;
      meshRef.current.rotation.y = scrollState.progress * Math.PI * 2;
    }
  });
  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[2, 2, 2]} />
      {/* <MeshTransmissionMaterial
        transmission={1} // cam miktarı
        thickness={0.4} // cam kalınlığı
        roughness={0.05} // pürüzlülük (parlaklık)
        ior={1.4} // kırılma indeksi (cam hissi)
        chromaticAberration={0.03}
        distortion={0.1}
        distortionScale={0.3}
        temporalDistortion={0.1}
      /> */}

      <meshStandardMaterial color='royalblue'/>
    </mesh>
  );
};

export default BoxGeometry;
