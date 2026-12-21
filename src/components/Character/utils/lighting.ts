import * as THREE from "three";
import { RGBELoader } from "three-stdlib";
import { gsap } from "gsap";

const setLighting = (scene: THREE.Scene) => {
  const isDesktop = window.innerWidth > 1024;
  const directionalLight = new THREE.DirectionalLight(0xe7cfa0, 0.45);
  directionalLight.intensity = 0.45;
  directionalLight.position.set(-0.47, -0.32, -1);
  directionalLight.castShadow = isDesktop;
  if (isDesktop) {
    directionalLight.shadow.mapSize.width = 1024;
    directionalLight.shadow.mapSize.height = 1024;
    directionalLight.shadow.camera.near = 0.5;
    directionalLight.shadow.camera.far = 50;
  }
  scene.add(directionalLight);

  const pointLight = new THREE.PointLight(0xf3dfb8, 0, 100, 3);
  pointLight.position.set(3, 12, 4);
  pointLight.castShadow = false;
  scene.add(pointLight);

  new RGBELoader()
    .setPath("/models/")
    .load("char_enviorment.hdr?v=2", function (texture) {
      texture.mapping = THREE.EquirectangularReflectionMapping;
      scene.environment = texture;
      scene.environmentIntensity = 0.35;
      scene.environmentRotation.set(5.76, 85.85, 1);
    });

  function setPointLight(screenLight: THREE.Object3D | null) {
    const mat =
      screenLight && "material" in screenLight
        ? (screenLight.material as THREE.MeshStandardMaterial | undefined)
        : undefined;
    if (mat && mat.opacity > 0.9) {
      pointLight.intensity = mat.emissiveIntensity * 20;
    } else {
      pointLight.intensity = 0;
    }
  }
  const duration = 0.6;
  const ease = "power2.out";
  function turnOnLights() {
    gsap.to(scene, {
      environmentIntensity: 0.64,
      duration: duration,
      ease: ease,
    });
    gsap.to(directionalLight, {
      intensity: 1,
      duration: duration,
      ease: ease,
    });
    gsap.to(".character-rim", {
      y: "55%",
      opacity: 1,
      delay: 0.1,
      duration: 0.8,
    });
  }

  return { setPointLight, turnOnLights };
};

export default setLighting;
