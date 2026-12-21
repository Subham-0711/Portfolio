import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = async (): Promise<GLTF | null> => {
    try {
      const encryptedBlob = await decryptFile(
        "/models/character.enc?v=2",
        "MyCharacter12"
      );
      const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

      return await new Promise<GLTF | null>((resolve, reject) => {
        loader.load(
          blobUrl,
          async (gltf) => {
            try {
              URL.revokeObjectURL(blobUrl);
              const character = gltf.scene;
              await renderer.compileAsync(character, camera, scene);
              character.traverse((child: THREE.Object3D) => {
                if ((child as THREE.Mesh).isMesh) {
                  const mesh = child as THREE.Mesh;

                  // Change clothing colors to match site theme
                  if (mesh.material) {
                    if (mesh.name === "BODY.SHIRT") {
                      const newMat = (mesh.material as THREE.Material).clone() as THREE.MeshStandardMaterial;
                      newMat.color = new THREE.Color("#8B4513");
                      mesh.material = newMat;
                    } else if (mesh.name === "Pant") {
                      const newMat = (mesh.material as THREE.Material).clone() as THREE.MeshStandardMaterial;
                      newMat.color = new THREE.Color("#000000");
                      mesh.material = newMat;
                    }
                  }

                  const isDesktop = window.innerWidth > 1024;
                  child.castShadow = isDesktop;
                  child.receiveShadow = isDesktop;
                  mesh.frustumCulled = true;
                }
              });

              setCharTimeline(character, camera);
              setAllTimeline();

              const footR = character?.getObjectByName("footR");
              if (footR) footR.position.y = 3.36;
              const footL = character?.getObjectByName("footL");
              if (footL) footL.position.y = 3.36;

              dracoLoader.dispose();
              resolve(gltf);
            } catch (err) {
              URL.revokeObjectURL(blobUrl);
              reject(err);
            }
          },
          undefined,
          (error) => {
            URL.revokeObjectURL(blobUrl);
            console.error("Error loading GLTF model:", error);
            reject(error);
          }
        );
      });
    } catch (err) {
      console.error("Decrypt / Character Load Error:", err);
      throw err;
    }
  };

  return { loadCharacter };
};

export default setCharacter;
