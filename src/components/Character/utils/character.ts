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

  const loadCharacter = () => {
    return new Promise<GLTF | null>(async (resolve, reject) => {
      try {
        const encryptedBlob = await decryptFile(
          "/models/character.enc",
          "Character3D#@"
        );
        const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

        let character: THREE.Object3D;
        loader.load(
          blobUrl,
          async (gltf) => {
            character = gltf.scene;
            await renderer.compileAsync(character, camera, scene);
            const partColors: Record<
              string,
              { color: string; roughness: number; metalness: number }
            > = {
              Plane007: { color: "#e2ab8a", roughness: 0.65, metalness: 0.0 },
              Neck: { color: "#e2ab8a", roughness: 0.65, metalness: 0.0 },
              Hand: { color: "#e2ab8a", roughness: 0.65, metalness: 0.0 },
              Ear001: { color: "#da9f7d", roughness: 0.65, metalness: 0.0 },
              BODYSHIRT: { color: "#252b3d", roughness: 0.85, metalness: 0.05 },
              Pant: { color: "#151822", roughness: 0.85, metalness: 0.05 },
              Shoe: { color: "#1d2230", roughness: 0.7, metalness: 0.08 },
              Sole: { color: "#d4d4d8", roughness: 0.6, metalness: 0.05 },
              Cube002: { color: "#1e1b24", roughness: 0.75, metalness: 0.1 },
              Plane003: { color: "#191720", roughness: 0.6, metalness: 0.12 },
            };

            const normalizeName = (name?: string) =>
              (name || "").replace(/\./g, "");

            character.traverse((child: any) => {
              if (child.isMesh) {
                const mesh = child as THREE.Mesh;
                child.castShadow = true;
                child.receiveShadow = true;
                mesh.frustumCulled = true;

                const style =
                  partColors[normalizeName(child.name)] ||
                  partColors[normalizeName(child.parent?.name)];
                if (style && mesh.material && !Array.isArray(mesh.material)) {
                  const mat = (mesh.material as THREE.MeshStandardMaterial).clone();
                  mat.color.set(style.color);
                  mat.roughness = style.roughness;
                  mat.metalness = style.metalness;
                  mesh.material = mat;
                }
              }
            });
            resolve(gltf);
            setCharTimeline(character, camera);
            setAllTimeline();
            character!.getObjectByName("footR")!.position.y = 3.36;
            character!.getObjectByName("footL")!.position.y = 3.36;
            dracoLoader.dispose();
          },
          undefined,
          (error) => {
            console.error("Error loading GLTF model:", error);
            reject(error);
          }
        );
      } catch (err) {
        reject(err);
        console.error(err);
      }
    });
  };

  return { loadCharacter };
};

export default setCharacter;
