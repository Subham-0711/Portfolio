import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import setCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import { useLoading } from "../../context/LoadingContext";
import handleResize from "./utils/resizeUtils";
import {
  handleMouseMove,
  handleTouchEnd,
  handleHeadRotation,
  handleTouchMove,
} from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setProgress } from "../utils/loadingProgress";

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const { setLoading } = useLoading();

  const [, setChar] = useState<THREE.Object3D | null>(null);
  const [hasWebGLError, setHasWebGLError] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;

    if (canvasDiv.current) {
      const containerEl = canvasDiv.current;
      const isMobile = window.innerWidth <= 1024;
      const rect = containerEl.getBoundingClientRect();
      const container = {
        width: rect.width || window.innerWidth,
        height: rect.height || window.innerHeight,
      };
      const aspect = container.width / container.height;
      const scene = sceneRef.current ?? new THREE.Scene();
      sceneRef.current = scene;

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: !isMobile,
          powerPreference: isMobile ? "default" : "high-performance",
        });
      } catch (err) {
        console.warn("THREE.WebGLRenderer context creation failed:", err);
        setHasWebGLError(true);
        setLoading(100);
        return;
      }

      renderer.setSize(container.width, container.height);
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, isMobile ? 1.25 : 2)
      );
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1;
      containerEl.appendChild(renderer.domElement);

      const camera = new THREE.PerspectiveCamera(14.5, aspect, 0.1, 1000);
      camera.position.set(0, 13.1, 24.7);
      camera.zoom = 1.0;
      camera.updateProjectionMatrix();

      let headBone: THREE.Object3D | null = null;
      let screenLight: THREE.Object3D | null = null;
      let mixer: THREE.AnimationMixer;
      let loadedCharacter: THREE.Object3D | null = null;
      let resizeListener: (() => void) | null = null;

      const clock = new THREE.Clock();

      const light = setLighting(scene);
      const progress = setProgress((value) => setLoading(value));
      const { loadCharacter } = setCharacter(renderer, scene, camera);

      loadCharacter()
        .then((gltf) => {
          if (!isMounted) return;
          if (gltf) {
            const animations = setAnimations(gltf);
            if (hoverDivRef.current) {
              animations.hover(gltf, hoverDivRef.current);
            }
            mixer = animations.mixer;
            const character = gltf.scene;
            loadedCharacter = character;
            setChar(character);
            scene.add(character);
            headBone = character.getObjectByName("spine006") || null;
            screenLight = character.getObjectByName("screenlight") || null;
            progress.loaded().then(() => {
              if (!isMounted) return;
              light.turnOnLights();
              animations.startIntro();
            });
            resizeListener = () => {
              if (loadedCharacter) {
                handleResize(renderer, camera, canvasDiv, loadedCharacter);
              }
            };
            window.addEventListener("resize", resizeListener);
          }
        })
        .catch((err) => {
          if (!isMounted) return;
          console.warn("CHARACTER LOAD ERROR:", err);
          progress.clear();
        });

      let mouse = { x: 0, y: 0 },
        interpolation = { x: 0.1, y: 0.2 };

      const onMouseMove = (event: MouseEvent) => {
        handleMouseMove(event, (x, y) => (mouse = { x, y }));
      };

      let debounceTimer: ReturnType<typeof setTimeout> | undefined;
      let activeTouchMoveTarget: HTMLElement | null = null;
      const onTouchMoveHandler = (e: TouchEvent) => {
        handleTouchMove(e, (x, y) => (mouse = { x, y }));
      };

      const onTouchStart = (event: TouchEvent) => {
        const element = event.target as HTMLElement;
        activeTouchMoveTarget = element;
        debounceTimer = setTimeout(() => {
          element?.addEventListener("touchmove", onTouchMoveHandler);
        }, 200);
      };

      const onTouchEnd = () => {
        handleTouchEnd((x, y, interpolationX, interpolationY) => {
          mouse = { x, y };
          interpolation = { x: interpolationX, y: interpolationY };
        });
      };

      document.addEventListener("mousemove", onMouseMove);
      const landingDiv = document.getElementById("landingDiv");
      if (landingDiv) {
        landingDiv.addEventListener("touchstart", onTouchStart);
        landingDiv.addEventListener("touchend", onTouchEnd);
      }

      let reqId: number | null = null;
      let isVisible = true;

      const animate = () => {
        if (!isMounted || !isVisible) {
          reqId = null;
          return;
        }
        reqId = requestAnimationFrame(animate);
        if (headBone) {
          handleHeadRotation(
            headBone,
            mouse.x,
            mouse.y,
            interpolation.x,
            interpolation.y,
            THREE.MathUtils.lerp
          );
          light.setPointLight(screenLight);
        }
        const delta = clock.getDelta();
        if (mixer) {
          mixer.update(delta);
        }
        if (renderer && renderer.domElement) {
          renderer.render(scene, camera);
        }
      };

      const visibilityObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          const nowVisible = entry ? entry.isIntersecting : true;
          isVisible = nowVisible;
          if (nowVisible && reqId === null && isMounted) {
            clock.getDelta();
            animate();
          } else if (!nowVisible && reqId !== null) {
            cancelAnimationFrame(reqId);
            reqId = null;
          }
        },
        { rootMargin: "150px 0px" }
      );
      visibilityObserver.observe(containerEl);
      animate();

      return () => {
        isMounted = false;
        visibilityObserver.disconnect();
        if (reqId !== null) cancelAnimationFrame(reqId);
        if (debounceTimer) clearTimeout(debounceTimer);
        scene.clear();
        if (renderer) {
          renderer.dispose();
        }
        if (resizeListener) {
          window.removeEventListener("resize", resizeListener);
        }
        if (
          renderer &&
          renderer.domElement &&
          renderer.domElement.parentNode === containerEl
        ) {
          containerEl.removeChild(renderer.domElement);
        }
        document.removeEventListener("mousemove", onMouseMove);
        if (activeTouchMoveTarget) {
          activeTouchMoveTarget.removeEventListener(
            "touchmove",
            onTouchMoveHandler
          );
        }
        if (landingDiv) {
          landingDiv.removeEventListener("touchstart", onTouchStart);
          landingDiv.removeEventListener("touchend", onTouchEnd);
        }
      };
    }
  }, [setLoading]);

  if (hasWebGLError) {
    return (
      <div className="character-container">
        <div className="character-model">
          <div className="character-rim" style={{ opacity: 0.8 }}></div>
        </div>
      </div>
    );
  }

  return (
    <div className="character-container">
      <div className="character-model" ref={canvasDiv}>
        <div className="character-rim"></div>
        <div className="character-hover" ref={hoverDivRef}></div>
      </div>
    </div>
  );
};

export default Scene;
