import * as THREE from "three";
import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { EffectComposer, N8AO } from "@react-three/postprocessing";
import {
  BallCollider,
  Physics,
  RigidBody,
  CylinderCollider,
  RapierRigidBody,
} from "@react-three/rapier";

import { techList, TechDef, webpMap } from "../data/techData";

const textureLoader = new THREE.TextureLoader();

function createCanvasTexture(tech: TechDef): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = tech.bgColor || "#1e293b";
    ctx.fillRect(0, 0, 256, 256);

    const grad = ctx.createRadialGradient(128, 128, 15, 128, 128, 125);
    grad.addColorStop(0, "rgba(255, 255, 255, 0.35)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0.15)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = tech.textColor || "#ffffff";
    ctx.lineWidth = 7;
    ctx.strokeRect(10, 10, 236, 236);

    ctx.fillStyle = tech.textColor || "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const name = tech.name;
    if (name.length > 15) {
      ctx.font = "900 18px sans-serif";
      const words = name.split(" ");
      if (words.length >= 2) {
        const mid = Math.ceil(words.length / 2);
        ctx.fillText(words.slice(0, mid).join(" "), 128, 105);
        ctx.fillText(words.slice(mid).join(" "), 128, 151);
      } else {
        ctx.fillText(name, 128, 128);
      }
    } else if (name.length > 8) {
      ctx.font = "900 24px sans-serif";
      ctx.fillText(name, 128, 128);
    } else {
      ctx.font = "900 34px sans-serif";
      ctx.fillText(name, 128, 128);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

const sphereGeometry = new THREE.SphereGeometry(1, 24, 24);

const spheres = [...Array(32)].map(() => ({
  scale: [0.75, 1, 0.85, 1.1, 0.9][Math.floor(Math.random() * 5)],
}));

type SphereProps = {
  vec?: THREE.Vector3;
  scale: number;
  r?: typeof THREE.MathUtils.randFloatSpread;
  material: THREE.MeshPhysicalMaterial;
  isActive: boolean;
};

function SphereGeo({
  vec = new THREE.Vector3(),
  scale,
  r = THREE.MathUtils.randFloatSpread,
  material,
  isActive,
}: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);

  useFrame((_state, delta) => {
    if (!isActive || !api.current) return;
    delta = Math.min(0.1, delta);
    const impulse = vec
      .copy(api.current.translation())
      .normalize()
      .multiply(
        new THREE.Vector3(
          -50 * delta * scale,
          -150 * delta * scale,
          -50 * delta * scale
        )
      );

    api.current.applyImpulse(impulse, true);
  });

  return (
    <RigidBody
      linearDamping={0.75}
      angularDamping={0.15}
      friction={0.2}
      position={[r(20), r(20) - 25, r(20) - 10]}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <CylinderCollider
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 1.2 * scale]}
        args={[0.15 * scale, 0.275 * scale]}
      />
      <mesh
        castShadow
        receiveShadow
        scale={scale}
        geometry={sphereGeometry}
        material={material}
        rotation={[0.3, 1, 1]}
      />
    </RigidBody>
  );
}

type PointerProps = {
  vec?: THREE.Vector3;
  isActive: boolean;
};

function Pointer({ vec = new THREE.Vector3(), isActive }: PointerProps) {
  const ref = useRef<RapierRigidBody>(null);

  useFrame(({ pointer, viewport }) => {
    if (!isActive) return;
    const targetVec = vec.lerp(
      new THREE.Vector3(
        (pointer.x * viewport.width) / 2,
        (pointer.y * viewport.height) / 2,
        0
      ),
      0.2
    );
    ref.current?.setNextKinematicTranslation(targetVec);
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

const TechStackScene = ({ isActive }: { isActive: boolean }) => {
  const materials = useMemo(() => {
    return techList.map((tech) => {
      const texture = webpMap[tech.name]
        ? textureLoader.load(webpMap[tech.name])
        : createCanvasTexture(tech);

      return new THREE.MeshPhysicalMaterial({
        color: "#ffffff",
        map: texture,
        emissive: "#ffffff",
        emissiveMap: texture,
        emissiveIntensity: 0.35,
        metalness: 0.1,
        roughness: 0.3,
        clearcoat: 0.3,
      });
    });
  }, []);

  useEffect(() => {
    return () => {
      materials.forEach((mat) => {
        mat.map?.dispose();
        mat.dispose();
      });
    };
  }, [materials]);

  return (
    <Canvas
      shadows
      frameloop={isActive ? "always" : "demand"}
      dpr={[1, 1.5]}
      gl={{ alpha: true, stencil: false, depth: false, antialias: false }}
      camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
      onCreated={(state) => (state.gl.toneMappingExposure = 1.5)}
      className="tech-canvas"
    >
      <ambientLight intensity={1.2} />
      <spotLight
        position={[20, 20, 25]}
        penumbra={1}
        angle={0.2}
        color="white"
        castShadow
        shadow-mapSize={[512, 512]}
      />
      <directionalLight position={[0, 5, -4]} intensity={2} />
      <Physics gravity={[0, 0, 0]}>
        <Pointer isActive={isActive} />
        {spheres.map((props, i) => (
          <SphereGeo
            key={i}
            {...props}
            material={materials[i % materials.length]}
            isActive={isActive}
          />
        ))}
      </Physics>
      <Environment
        files="/models/char_enviorment.hdr?v=2"
        environmentIntensity={0.5}
        environmentRotation={[0, 4, 2]}
      />
      <EffectComposer enableNormalPass={false}>
        <N8AO color="#040c1b" aoRadius={2} intensity={1.15} />
      </EffectComposer>
    </Canvas>
  );
};

export default TechStackScene;
