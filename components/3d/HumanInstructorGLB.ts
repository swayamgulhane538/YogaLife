/**
 * YogaLife 3D Engine - HumanInstructorGLB
 * Loads and prepares the MIT-licensed photorealistic rigged human 3D instructor
 * (assets/models/instructor.glb) using Three.js GLTFLoader + MeshoptDecoder.
 * Normalizes bone names (no colons) so AnimationMixer PropertyBinding binds cleanly.
 */

import * as THREE from 'three';
import { Platform } from 'react-native';
import { Asset } from 'expo-asset';
import { GLTFLoader, GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const INSTRUCTOR_GLB_ASSET = require('../../assets/models/instructor.glb');

export interface RestBoneSnapshot {
  name: string;
  localPosition: THREE.Vector3;
  localQuaternion: THREE.Quaternion;
  worldPosition: THREE.Vector3;
  worldQuaternion: THREE.Quaternion;
  primaryChildDirWorld: THREE.Vector3 | null;
  length: number;
}

export interface LoadedHumanInstructor {
  group: THREE.Group;
  modelRoot: THREE.Object3D;
  bones: Record<string, THREE.Bone>;
  skeleton: THREE.Skeleton | null;
  restSnapshot: Record<string, RestBoneSnapshot>;
  mixer: THREE.AnimationMixer;
  hipsToRootScale: number;
  dispose: () => void;
}

// Preferred child bone (canonical names without mixamorig: prefix) for determining bone longitudinal axis
const PRIMARY_CHILD_MAP: Record<string, string> = {
  Hips: 'Spine',
  Spine: 'Spine1',
  Spine1: 'Spine2',
  Spine2: 'Neck',
  Neck: 'Head',
  Head: 'HeadEnd',
  LeftShoulder: 'LeftArm',
  LeftArm: 'LeftForeArm',
  LeftForeArm: 'LeftHand',
  LeftHand: 'LeftHandMiddle1',
  RightShoulder: 'RightArm',
  RightArm: 'RightForeArm',
  RightForeArm: 'RightHand',
  RightHand: 'RightHandMiddle1',
  LeftUpLeg: 'LeftLeg',
  LeftLeg: 'LeftFoot',
  LeftFoot: 'LeftToeBase',
  LeftToeBase: 'LeftToeEnd',
  RightUpLeg: 'RightLeg',
  RightLeg: 'RightFoot',
  RightFoot: 'RightToeBase',
  RightToeBase: 'RightToeEnd',
};

function canonicalBoneName(rawName: string): string {
  return rawName.replace(/^mixamorig[:_]?/i, '').replace(/[:|]/g, '_');
}

let cachedArrayBufferPromise: Promise<ArrayBuffer> | null = null;

async function resolveGlbBuffer(): Promise<ArrayBuffer> {
  if (cachedArrayBufferPromise) {
    return cachedArrayBufferPromise;
  }

  cachedArrayBufferPromise = (async () => {
    let uri: string;
    if (typeof INSTRUCTOR_GLB_ASSET === 'string') {
      uri = INSTRUCTOR_GLB_ASSET;
    } else if (
      INSTRUCTOR_GLB_ASSET &&
      typeof INSTRUCTOR_GLB_ASSET === 'object' &&
      typeof INSTRUCTOR_GLB_ASSET.uri === 'string'
    ) {
      uri = INSTRUCTOR_GLB_ASSET.uri;
    } else {
      const asset = Asset.fromModule(INSTRUCTOR_GLB_ASSET);
      if (Platform.OS !== 'web') {
        await asset.downloadAsync();
      }
      uri = asset.localUri || asset.uri;
    }

    const response = await fetch(uri);
    if (!response.ok) {
      throw new Error(`Failed to fetch instructor GLB (${response.status}): ${uri}`);
    }
    return response.arrayBuffer();
  })().catch((err) => {
    cachedArrayBufferPromise = null;
    throw err;
  });

  return cachedArrayBufferPromise;
}

/**
 * Loads the realistic rigged human GLB instructor and extracts skeletal metadata.
 */
export async function loadRealisticInstructor(): Promise<LoadedHumanInstructor> {
  const buffer = await resolveGlbBuffer();
  await MeshoptDecoder.ready;

  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);

  const gltf: GLTF = await new Promise((resolve, reject) => {
    loader.parse(buffer, '', resolve, reject);
  });

  const group = new THREE.Group();
  group.name = 'RealisticYogaInstructorRoot';

  const modelRoot = gltf.scene;
  modelRoot.name = 'InstructorGLBScene';
  group.add(modelRoot);

  const bones: Record<string, THREE.Bone> = {};
  let mainSkeleton: THREE.Skeleton | null = null;

  modelRoot.traverse((obj: THREE.Object3D) => {
    if ((obj as THREE.Bone).isBone) {
      // Normalize bone name so Three.js PropertyBinding never fails on colons
      const cleanName = canonicalBoneName(obj.name);
      obj.name = cleanName;
      bones[cleanName] = obj as THREE.Bone;
    }
    if ((obj as THREE.Mesh).isMesh) {
      const mesh = obj as THREE.Mesh;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;

      if ((mesh as THREE.SkinnedMesh).isSkinnedMesh) {
        const skinned = mesh as THREE.SkinnedMesh;
        if (!mainSkeleton && skinned.skeleton) {
          mainSkeleton = skinned.skeleton;
        }
      }

      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const mat of materials) {
        if (mat && (mat as THREE.MeshStandardMaterial).isMeshStandardMaterial) {
          const std = mat as THREE.MeshStandardMaterial;
          std.roughness = Math.min(0.86, Math.max(0.42, std.roughness ?? 0.65));
          std.metalness = Math.min(0.05, std.metalness ?? 0.0);
          std.envMapIntensity = 0.9;
          std.needsUpdate = true;
        }
      }
    }
  });

  // Fallback child lookup for HeadTop_End if model uses Mixamo naming
  if (bones.HeadTop_End && !bones.HeadEnd) {
    bones.HeadEnd = bones.HeadTop_End;
  }
  if (bones.LeftToe_End && !bones.LeftToeEnd) {
    bones.LeftToeEnd = bones.LeftToe_End;
  }
  if (bones.RightToe_End && !bones.RightToeEnd) {
    bones.RightToeEnd = bones.RightToe_End;
  }

  group.updateMatrixWorld(true);

  const restSnapshot: Record<string, RestBoneSnapshot> = {};
  const worldPosMap: Record<string, THREE.Vector3> = {};

  for (const [name, bone] of Object.entries(bones)) {
    const wp = new THREE.Vector3();
    bone.getWorldPosition(wp);
    worldPosMap[name] = wp;
  }

  for (const [name, bone] of Object.entries(bones)) {
    const wp = worldPosMap[name].clone();
    const wq = new THREE.Quaternion();
    bone.getWorldQuaternion(wq);

    let dir: THREE.Vector3 | null = null;
    let length = 0;
    const childName = PRIMARY_CHILD_MAP[name];
    if (childName && worldPosMap[childName]) {
      const diff = worldPosMap[childName].clone().sub(wp);
      length = diff.length();
      if (length > 1e-5) {
        dir = diff.normalize();
      }
    }

    restSnapshot[name] = {
      name,
      localPosition: bone.position.clone(),
      localQuaternion: bone.quaternion.clone(),
      worldPosition: wp,
      worldQuaternion: wq,
      primaryChildDirWorld: dir,
      length,
    };
  }

  let hipsToRootScale = 1;
  const hips = bones.Hips;
  if (hips && hips.parent) {
    const parentWorldScale = new THREE.Vector3();
    hips.parent.getWorldScale(parentWorldScale);
    if (parentWorldScale.y > 1e-5) {
      hipsToRootScale = 1 / parentWorldScale.y;
    }
  }

  const mixer = new THREE.AnimationMixer(group);

  const dispose = () => {
    mixer.stopAllAction();
    modelRoot.traverse((obj: THREE.Object3D) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.geometry?.dispose();
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        for (const m of mats) {
          if (!m) continue;
          const std = m as THREE.MeshStandardMaterial;
          std.map?.dispose();
          std.normalMap?.dispose();
          std.roughnessMap?.dispose();
          std.metalnessMap?.dispose();
          m.dispose();
        }
      }
    });
  };

  return {
    group,
    modelRoot,
    bones,
    skeleton: mainSkeleton,
    restSnapshot,
    mixer,
    hipsToRootScale,
    dispose,
  };
}
