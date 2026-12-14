/**
 * YogaLife 3D Engine - PoseIKSolver
 * Anatomical World-Space & 2-Bone Inverse Kinematics Solver for rigged human GLB skeletons.
 *
 * Features:
 * - Canonical bone keys (works across Rocketbox/Valid-Avatars/Mixamo GLB skeletons)
 * - Exact orthonormal basis alignment from extracted GLB rest pose
 * - World-frame spinal & cervical flexion/extension/twist distribution (immune to bone roll)
 * - Analytical 2-Bone IK for arms and legs with pole vector constraints
 * - Left / Right side mirroring for unilateral balancing poses
 * - Natural hand & finger mudra shaping
 * - Automatic mat-contact gravity grounding
 * - Bakes smooth THREE.AnimationClip tracks targeting all GLB bones
 */

import * as THREE from 'three';
import { LoadedHumanInstructor, RestBoneSnapshot } from './HumanInstructorGLB';

export type Vec3Tuple = [number, number, number];
export type HandStyle = 'relaxed' | 'open' | 'anjali' | 'chin' | 'grip' | 'mat' | 'fist';
export type GroundMode =
  | 'feet'
  | 'seated'
  | 'prone'
  | 'supine'
  | 'knees'
  | 'allFours'
  | 'shoulders'
  | 'manual';

export interface LimbIKTarget {
  target: Vec3Tuple;
  pole: Vec3Tuple;
  endDir?: Vec3Tuple;
  endNormal?: Vec3Tuple;
  handStyle?: HandStyle;
}

export interface LimbDirTarget {
  upperDir: Vec3Tuple;
  lowerDir: Vec3Tuple;
  pole: Vec3Tuple;
  endDir?: Vec3Tuple;
  endNormal?: Vec3Tuple;
  handStyle?: HandStyle;
}

export interface AnatomicalPoseFrame {
  hipsRotationDeg?: Vec3Tuple;
  hipsPosition?: Vec3Tuple;
  spineDeg?: Vec3Tuple;
  neckDeg?: Vec3Tuple;
  leftArm?: { ik?: LimbIKTarget; dir?: LimbDirTarget };
  rightArm?: { ik?: LimbIKTarget; dir?: LimbDirTarget };
  leftLeg?: { ik?: LimbIKTarget; dir?: LimbDirTarget };
  rightLeg?: { ik?: LimbIKTarget; dir?: LimbDirTarget };
  groundMode?: GroundMode;
  groundOffset?: number;
}

export interface AnatomicalKeyframe {
  time: number;
  pose: AnatomicalPoseFrame;
}

export interface AnatomicalPoseAnimation {
  poseId: string;
  loop: boolean;
  supportsSideMirror?: boolean;
  keyframes: AnatomicalKeyframe[];
}

const DEG2RAD = Math.PI / 180;

function mirrorVec(v: Vec3Tuple): Vec3Tuple {
  return [-v[0], v[1], v[2]];
}

function mirrorEulerDeg(e: Vec3Tuple): Vec3Tuple {
  return [e[0], -e[1], -e[2]];
}

function mirrorLimb(
  limb?: { ik?: LimbIKTarget; dir?: LimbDirTarget }
): { ik?: LimbIKTarget; dir?: LimbDirTarget } | undefined {
  if (!limb) return undefined;
  if (limb.ik) {
    return {
      ik: {
        target: mirrorVec(limb.ik.target),
        pole: mirrorVec(limb.ik.pole),
        endDir: limb.ik.endDir ? mirrorVec(limb.ik.endDir) : undefined,
        endNormal: limb.ik.endNormal ? mirrorVec(limb.ik.endNormal) : undefined,
        handStyle: limb.ik.handStyle,
      },
    };
  }
  if (limb.dir) {
    return {
      dir: {
        upperDir: mirrorVec(limb.dir.upperDir),
        lowerDir: mirrorVec(limb.dir.lowerDir),
        pole: mirrorVec(limb.dir.pole),
        endDir: limb.dir.endDir ? mirrorVec(limb.dir.endDir) : undefined,
        endNormal: limb.dir.endNormal ? mirrorVec(limb.dir.endNormal) : undefined,
        handStyle: limb.dir.handStyle,
      },
    };
  }
  return undefined;
}

export function mirrorPoseFrame(frame: AnatomicalPoseFrame): AnatomicalPoseFrame {
  return {
    ...frame,
    hipsRotationDeg: frame.hipsRotationDeg
      ? mirrorEulerDeg(frame.hipsRotationDeg)
      : undefined,
    hipsPosition: frame.hipsPosition ? mirrorVec(frame.hipsPosition) : undefined,
    spineDeg: frame.spineDeg ? mirrorEulerDeg(frame.spineDeg) : undefined,
    neckDeg: frame.neckDeg ? mirrorEulerDeg(frame.neckDeg) : undefined,
    leftArm: mirrorLimb(frame.rightArm),
    rightArm: mirrorLimb(frame.leftArm),
    leftLeg: mirrorLimb(frame.rightLeg),
    rightLeg: mirrorLimb(frame.leftLeg),
  };
}

/**
 * Orthonormal basis rotation mapping (u0, v0) -> (u1, v1) in world space.
 */
function rotationBetweenBases(
  u0: THREE.Vector3,
  v0: THREE.Vector3,
  u1: THREE.Vector3,
  v1: THREE.Vector3
): THREE.Quaternion {
  const y0 = u0.clone().normalize();
  const v0Proj = v0.clone().sub(y0.clone().multiplyScalar(v0.dot(y0)));
  if (v0Proj.lengthSq() < 1e-6) {
    v0Proj.set(Math.abs(y0.z) < 0.9 ? 0 : 1, 0, Math.abs(y0.z) < 0.9 ? 1 : 0);
    v0Proj.sub(y0.clone().multiplyScalar(v0Proj.dot(y0)));
  }
  const z0 = v0Proj.normalize();
  const x0 = new THREE.Vector3().crossVectors(y0, z0).normalize();

  const y1 = u1.clone().normalize();
  const v1Proj = v1.clone().sub(y1.clone().multiplyScalar(v1.dot(y1)));
  if (v1Proj.lengthSq() < 1e-6) {
    const fallback =
      Math.abs(y1.z) < 0.9 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(1, 0, 0);
    v1Proj.copy(fallback).sub(y1.clone().multiplyScalar(fallback.dot(y1)));
  }
  const z1 = v1Proj.normalize();
  const x1 = new THREE.Vector3().crossVectors(y1, z1).normalize();

  const m0 = new THREE.Matrix4().makeBasis(x0, y0, z0);
  const m1 = new THREE.Matrix4().makeBasis(x1, y1, z1);
  const rotMat = m1.multiply(m0.transpose());
  return new THREE.Quaternion().setFromRotationMatrix(rotMat);
}

/**
 * Analytical 2-Bone Inverse Kinematics solver.
 */
export function solveTwoBoneIK(
  rootPos: THREE.Vector3,
  targetPos: THREE.Vector3,
  len1: number,
  len2: number,
  poleDir: THREE.Vector3
): { midPos: THREE.Vector3; endPos: THREE.Vector3 } {
  const toTarget = targetPos.clone().sub(rootPos);
  let dist = toTarget.length();
  const maxReach = (len1 + len2) * 0.996;
  const minReach = Math.abs(len1 - len2) + 0.04;

  if (dist < 1e-5) {
    toTarget.set(0, -1, 0);
    dist = minReach;
  }
  const dir = toTarget.clone().normalize();
  const clampedDist = Math.max(minReach, Math.min(maxReach, dist));
  const endPos = rootPos.clone().addScaledVector(dir, clampedDist);

  const cosAngle = Math.max(
    -1,
    Math.min(1, (len1 * len1 + clampedDist * clampedDist - len2 * len2) / (2 * len1 * clampedDist))
  );
  const sinAngle = Math.sqrt(Math.max(0, 1 - cosAngle * cosAngle));

  let bendAxis = poleDir.clone().sub(dir.clone().multiplyScalar(poleDir.dot(dir)));
  if (bendAxis.lengthSq() < 1e-6) {
    bendAxis.set(0, 0, 1).sub(dir.clone().multiplyScalar(dir.z));
    if (bendAxis.lengthSq() < 1e-6) {
      bendAxis.set(1, 0, 0);
    }
  }
  bendAxis.normalize();

  const midPos = rootPos
    .clone()
    .addScaledVector(dir, len1 * cosAngle)
    .addScaledVector(bendAxis, len1 * sinAngle);

  return { midPos, endPos };
}

function solveBoneLocalQuat(
  bone: THREE.Bone,
  snap: RestBoneSnapshot,
  restRefNormal: THREE.Vector3,
  targetDirW: THREE.Vector3,
  targetRefNormalW: THREE.Vector3
): THREE.Quaternion {
  const restDirW = snap.primaryChildDirWorld || new THREE.Vector3(0, 1, 0);
  const deltaWorld = rotationBetweenBases(restDirW, restRefNormal, targetDirW, targetRefNormalW);
  const targetWorldQ = deltaWorld.multiply(snap.worldQuaternion);

  const parentWorldQ = new THREE.Quaternion();
  if (bone.parent) {
    bone.parent.updateMatrixWorld(true);
    bone.parent.getWorldQuaternion(parentWorldQ);
  }
  return parentWorldQ.invert().multiply(targetWorldQ).normalize();
}

const HAND_STYLE_CURLS: Record<HandStyle, Record<string, [number, number, number]>> = {
  relaxed: {
    Thumb: [0.1, 0.14, 0.1],
    Index: [0.14, 0.2, 0.14],
    Middle: [0.18, 0.24, 0.16],
    Ring: [0.22, 0.28, 0.2],
    Pinky: [0.26, 0.32, 0.22],
  },
  open: {
    Thumb: [0.02, 0.04, 0.02],
    Index: [0.02, 0.03, 0.02],
    Middle: [0.02, 0.03, 0.02],
    Ring: [0.03, 0.04, 0.02],
    Pinky: [0.04, 0.05, 0.03],
  },
  anjali: {
    Thumb: [0.02, 0.04, 0.02],
    Index: [0.02, 0.03, 0.02],
    Middle: [0.02, 0.03, 0.02],
    Ring: [0.02, 0.03, 0.02],
    Pinky: [0.03, 0.04, 0.02],
  },
  mat: {
    Thumb: [0.02, 0.03, 0.02],
    Index: [0.02, 0.03, 0.02],
    Middle: [0.02, 0.03, 0.02],
    Ring: [0.02, 0.03, 0.02],
    Pinky: [0.02, 0.03, 0.02],
  },
  chin: {
    Thumb: [0.42, 0.35, 0.25],
    Index: [0.75, 0.85, 0.55],
    Middle: [0.06, 0.08, 0.04],
    Ring: [0.08, 0.1, 0.06],
    Pinky: [0.1, 0.12, 0.08],
  },
  grip: {
    Thumb: [0.5, 0.65, 0.45],
    Index: [0.85, 1.05, 0.75],
    Middle: [0.9, 1.1, 0.8],
    Ring: [0.9, 1.1, 0.8],
    Pinky: [0.85, 1.05, 0.75],
  },
  fist: {
    Thumb: [0.65, 0.75, 0.55],
    Index: [1.1, 1.3, 0.9],
    Middle: [1.15, 1.35, 0.95],
    Ring: [1.15, 1.35, 0.95],
    Pinky: [1.1, 1.3, 0.9],
  },
};

function applyHandStyle(
  bones: Record<string, THREE.Bone>,
  rest: Record<string, RestBoneSnapshot>,
  side: 'Left' | 'Right',
  style: HandStyle
) {
  const fingers = ['Index', 'Middle', 'Ring', 'Pinky'];
  const s = side === 'Left' ? 1 : -1;
  const curls = HAND_STYLE_CURLS[style] || HAND_STYLE_CURLS.relaxed;

  for (const f of fingers) {
    const vals = curls[f];
    for (let j = 1; j <= 3; j++) {
      const bName = `${side}Hand${f}${j}`;
      const b = bones[bName];
      const snap = rest[bName];
      if (b && snap) {
        const qCurl = new THREE.Quaternion().setFromEuler(
          new THREE.Euler(0, 0, s * vals[j - 1])
        );
        b.quaternion.copy(snap.localQuaternion).multiply(qCurl);
      }
    }
  }

  for (let j = 1; j <= 3; j++) {
    const bName = `${side}HandThumb${j}`;
    const b = bones[bName];
    const snap = rest[bName];
    if (b && snap) {
      const qCurl = new THREE.Quaternion().setFromEuler(
        new THREE.Euler(curls.Thumb[j - 1] * 0.6, s * curls.Thumb[j - 1] * 0.4, 0)
      );
      b.quaternion.copy(snap.localQuaternion).multiply(qCurl);
    }
  }
}

/**
 * Evaluates an AnatomicalPoseFrame onto the loaded GLB skeleton and returns
 * exact local bone quaternions + root hips position.
 */
export function solvePoseFrame(
  instructor: LoadedHumanInstructor,
  rawFrame: AnatomicalPoseFrame,
  mirrorSide: 'right' | 'left' = 'right'
): {
  quaternions: Record<string, THREE.Quaternion>;
  hipsPosition: THREE.Vector3;
} {
  const frame = mirrorSide === 'left' ? mirrorPoseFrame(rawFrame) : rawFrame;
  const { group, bones, restSnapshot, hipsToRootScale } = instructor;

  // 1. Reset skeleton to clean rest pose
  for (const [name, bone] of Object.entries(bones)) {
    const snap = restSnapshot[name];
    if (snap) {
      bone.position.copy(snap.localPosition);
      bone.quaternion.copy(snap.localQuaternion);
    }
  }

  // 2. Position & orient Hips in world space
  const hips = bones.Hips;
  const hipsSnap = restSnapshot.Hips;
  const targetHipsWorldPos = new THREE.Vector3(...(frame.hipsPosition || [0, 0.96, 0]));

  group.updateMatrixWorld(true);
  if (hips) {
    if (hips.parent && hips.parent !== group) {
      hips.position.copy(hips.parent.worldToLocal(targetHipsWorldPos.clone()));
    } else {
      // Hips is direct child of InstructorGLBScene
      hips.position.copy(targetHipsWorldPos);
    }
  }

  const [hp = 0, hy = 0, hr = 0] = frame.hipsRotationDeg || [0, 0, 0];
  const hipsDeltaWorld = new THREE.Quaternion().setFromEuler(
    new THREE.Euler(hp * DEG2RAD, hy * DEG2RAD, hr * DEG2RAD, 'YXZ')
  );
  if (hips && hipsSnap && hips.parent) {
    const parentWQ = new THREE.Quaternion();
    hips.parent.updateMatrixWorld(true);
    hips.parent.getWorldQuaternion(parentWQ);
    const targetWQ = hipsDeltaWorld.clone().multiply(hipsSnap.worldQuaternion);
    hips.quaternion.copy(parentWQ.invert().multiply(targetWQ).normalize());
  }

  // 3. Distribute Spine & Neck bend in the current pelvis-aligned world frame
  // Immune to internal rig bone roll (works equally on Rocketbox/Valid-Avatars/Mixamo)
  let accumWorldDelta = hipsDeltaWorld.clone();

  const applyBodyChain = (names: string[], weights: number[], degTuple?: Vec3Tuple) => {
    const [flex = 0, twist = 0, side = 0] = degTuple || [0, 0, 0];
    for (let i = 0; i < names.length; i++) {
      const b = bones[names[i]];
      const snap = restSnapshot[names[i]];
      if (!b || !snap) continue;

      const w = weights[i];
      // Express Euler bend in current accumulated body frame
      const bodyLocalDelta = new THREE.Quaternion().setFromEuler(
        new THREE.Euler(flex * w * DEG2RAD, twist * w * DEG2RAD, side * w * DEG2RAD, 'YXZ')
      );
      const stepWorldDelta = accumWorldDelta
        .clone()
        .multiply(bodyLocalDelta)
        .multiply(accumWorldDelta.clone().invert());
      accumWorldDelta = stepWorldDelta.multiply(accumWorldDelta).normalize();

      const targetWorldQ = accumWorldDelta.clone().multiply(snap.worldQuaternion);
      const parentWQ = new THREE.Quaternion();
      if (b.parent) {
        b.parent.updateMatrixWorld(true);
        b.parent.getWorldQuaternion(parentWQ);
      }
      b.quaternion.copy(parentWQ.invert().multiply(targetWorldQ).normalize());
      b.updateMatrixWorld(true);
    }
  };

  applyBodyChain(['Spine', 'Spine1', 'Spine2'], [0.34, 0.33, 0.33], frame.spineDeg);
  applyBodyChain(['Neck', 'Head'], [0.45, 0.55], frame.neckDeg);

  group.updateMatrixWorld(true);

  // 4. Solve Legs
  const solveLeg = (
    side: 'Left' | 'Right',
    spec?: { ik?: LimbIKTarget; dir?: LimbDirTarget }
  ) => {
    const upBone = bones[`${side}UpLeg`];
    const lowBone = bones[`${side}Leg`];
    const footBone = bones[`${side}Foot`];
    const upSnap = restSnapshot[`${side}UpLeg`];
    const lowSnap = restSnapshot[`${side}Leg`];
    const footSnap = restSnapshot[`${side}Foot`];
    if (!upBone || !lowBone || !upSnap || !lowSnap) return;

    const restRefKnee = new THREE.Vector3(0, 0, 1);
    let upperDirW = new THREE.Vector3(0, -1, 0);
    let lowerDirW = new THREE.Vector3(0, -1, 0);
    let poleW = new THREE.Vector3(0, 0, 1);
    let endDir: Vec3Tuple | undefined;
    let endNormal: Vec3Tuple | undefined;

    if (spec?.ik) {
      const hipPos = new THREE.Vector3();
      upBone.getWorldPosition(hipPos);
      const targetPos = new THREE.Vector3(...spec.ik.target);
      poleW = new THREE.Vector3(...spec.ik.pole).normalize();
      const { midPos, endPos } = solveTwoBoneIK(
        hipPos,
        targetPos,
        upSnap.length || 0.39,
        lowSnap.length || 0.42,
        poleW
      );
      upperDirW = midPos.clone().sub(hipPos).normalize();
      lowerDirW = endPos.clone().sub(midPos).normalize();
      endDir = spec.ik.endDir;
      endNormal = spec.ik.endNormal;
    } else if (spec?.dir) {
      upperDirW = new THREE.Vector3(...spec.dir.upperDir).normalize();
      lowerDirW = new THREE.Vector3(...spec.dir.lowerDir).normalize();
      poleW = new THREE.Vector3(...spec.dir.pole).normalize();
      endDir = spec.dir.endDir;
      endNormal = spec.dir.endNormal;
    }

    upBone.quaternion.copy(solveBoneLocalQuat(upBone, upSnap, restRefKnee, upperDirW, poleW));
    upBone.updateMatrixWorld(true);

    lowBone.quaternion.copy(solveBoneLocalQuat(lowBone, lowSnap, restRefKnee, lowerDirW, poleW));
    lowBone.updateMatrixWorld(true);

    if (footBone && footSnap) {
      const targetFootDir = endDir
        ? new THREE.Vector3(...endDir).normalize()
        : new THREE.Vector3(0, -0.42, 0.91).normalize();
      const targetFootUp = endNormal
        ? new THREE.Vector3(...endNormal).normalize()
        : new THREE.Vector3(0, 1, 0);
      footBone.quaternion.copy(
        solveBoneLocalQuat(
          footBone,
          footSnap,
          new THREE.Vector3(0, 1, 0),
          targetFootDir,
          targetFootUp
        )
      );
      footBone.updateMatrixWorld(true);
    }
  };

  solveLeg('Left', frame.leftLeg);
  solveLeg('Right', frame.rightLeg);

  // 5. Solve Arms
  const solveArm = (
    side: 'Left' | 'Right',
    spec?: { ik?: LimbIKTarget; dir?: LimbDirTarget }
  ) => {
    const shBone = bones[`${side}Shoulder`];
    const armBone = bones[`${side}Arm`];
    const foreBone = bones[`${side}ForeArm`];
    const handBone = bones[`${side}Hand`];
    const shSnap = restSnapshot[`${side}Shoulder`];
    const armSnap = restSnapshot[`${side}Arm`];
    const foreSnap = restSnapshot[`${side}ForeArm`];
    const handSnap = restSnapshot[`${side}Hand`];
    if (!armBone || !foreBone || !armSnap || !foreSnap) return;

    const restRefElbow = new THREE.Vector3(0, 0, -1);
    let upperDirW = new THREE.Vector3(side === 'Left' ? 0.14 : -0.14, -0.99, 0).normalize();
    let lowerDirW = upperDirW.clone();
    let poleW = new THREE.Vector3(0, 0, -1);
    let endDir: Vec3Tuple | undefined;
    let endNormal: Vec3Tuple | undefined;
    let handStyle: HandStyle = 'relaxed';

    if (spec?.ik) {
      const targetPos = new THREE.Vector3(...spec.ik.target);
      poleW = new THREE.Vector3(...spec.ik.pole).normalize();

      const shPos = new THREE.Vector3();
      armBone.getWorldPosition(shPos);
      if (shBone && shSnap && targetPos.y > shPos.y + 0.18) {
        const liftDir = targetPos.clone().sub(shPos).normalize();
        const shGoal = (
          shSnap.primaryChildDirWorld || new THREE.Vector3(side === 'Left' ? 1 : -1, 0, 0)
        )
          .clone()
          .lerp(liftDir, 0.25)
          .normalize();
        shBone.quaternion.copy(
          solveBoneLocalQuat(shBone, shSnap, new THREE.Vector3(0, 0, -1), shGoal, new THREE.Vector3(0, 0, -1))
        );
        shBone.updateMatrixWorld(true);
      }

      const armPos = new THREE.Vector3();
      armBone.getWorldPosition(armPos);
      const { midPos, endPos } = solveTwoBoneIK(
        armPos,
        targetPos,
        armSnap.length || 0.26,
        foreSnap.length || 0.23,
        poleW
      );
      upperDirW = midPos.clone().sub(armPos).normalize();
      lowerDirW = endPos.clone().sub(midPos).normalize();
      endDir = spec.ik.endDir;
      endNormal = spec.ik.endNormal;
      handStyle = spec.ik.handStyle || 'relaxed';
    } else if (spec?.dir) {
      upperDirW = new THREE.Vector3(...spec.dir.upperDir).normalize();
      lowerDirW = new THREE.Vector3(...spec.dir.lowerDir).normalize();
      poleW = new THREE.Vector3(...spec.dir.pole).normalize();
      endDir = spec.dir.endDir;
      endNormal = spec.dir.endNormal;
      handStyle = spec.dir.handStyle || 'relaxed';

      if (shBone && shSnap) {
        if (upperDirW.y > 0.35) {
          const shGoal = (
            shSnap.primaryChildDirWorld || new THREE.Vector3(side === 'Left' ? 1 : -1, 0, 0)
          )
            .clone()
            .lerp(upperDirW, 0.24)
            .normalize();
          shBone.quaternion.copy(
            solveBoneLocalQuat(shBone, shSnap, new THREE.Vector3(0, 0, -1), shGoal, new THREE.Vector3(0, 0, -1))
          );
          shBone.updateMatrixWorld(true);
        } else if (upperDirW.y < -0.25) {
          // Relax clavicle slightly downward when arms hang or rest low
          const relaxGoal = new THREE.Vector3(side === 'Left' ? 0.94 : -0.94, -0.34, 0).normalize();
          shBone.quaternion.copy(
            solveBoneLocalQuat(shBone, shSnap, new THREE.Vector3(0, 0, -1), relaxGoal, new THREE.Vector3(0, 0, -1))
          );
          shBone.updateMatrixWorld(true);
        }
      }
    }

    armBone.quaternion.copy(solveBoneLocalQuat(armBone, armSnap, restRefElbow, upperDirW, poleW));
    armBone.updateMatrixWorld(true);

    foreBone.quaternion.copy(solveBoneLocalQuat(foreBone, foreSnap, restRefElbow, lowerDirW, poleW));
    foreBone.updateMatrixWorld(true);

    if (handBone && handSnap) {
      const targetHandDir = endDir ? new THREE.Vector3(...endDir).normalize() : lowerDirW.clone();
      const targetHandUp = endNormal
        ? new THREE.Vector3(...endNormal).normalize()
        : new THREE.Vector3(0, 0, 1);
      handBone.quaternion.copy(
        solveBoneLocalQuat(
          handBone,
          handSnap,
          new THREE.Vector3(0, 1, 0),
          targetHandDir,
          targetHandUp
        )
      );
      handBone.updateMatrixWorld(true);
    }

    applyHandStyle(bones, restSnapshot, side, handStyle);
  };

  solveArm('Left', frame.leftArm);
  solveArm('Right', frame.rightArm);

  // 6. Ground-contact solver (aligns lowest contact point flush on yoga mat y = 0.01m)
  group.updateMatrixWorld(true);
  const groundMode = frame.groundMode || 'feet';
  if (groundMode !== 'manual' && hips) {
    const contactSpecs: Array<{ bone: string; radius: number }> =
      groundMode === 'feet'
        ? [
            { bone: 'LeftToeEnd', radius: 0.015 },
            { bone: 'RightToeEnd', radius: 0.015 },
            { bone: 'LeftToeBase', radius: 0.03 },
            { bone: 'RightToeBase', radius: 0.03 },
            { bone: 'LeftFoot', radius: 0.09 },
            { bone: 'RightFoot', radius: 0.09 },
          ]
        : groundMode === 'seated'
        ? [
            { bone: 'Hips', radius: 0.09 },
            { bone: 'LeftToeEnd', radius: 0.02 },
            { bone: 'RightToeEnd', radius: 0.02 },
            { bone: 'LeftFoot', radius: 0.06 },
            { bone: 'RightFoot', radius: 0.06 },
            { bone: 'LeftLeg', radius: 0.05 },
            { bone: 'RightLeg', radius: 0.05 },
          ]
        : groundMode === 'prone'
        ? [
            { bone: 'Hips', radius: 0.09 },
            { bone: 'LeftToeEnd', radius: 0.02 },
            { bone: 'RightToeEnd', radius: 0.02 },
            { bone: 'LeftLeg', radius: 0.05 },
            { bone: 'RightLeg', radius: 0.05 },
          ]
        : groundMode === 'supine'
        ? [
            { bone: 'Hips', radius: 0.09 },
            { bone: 'Spine2', radius: 0.11 },
            { bone: 'Head', radius: 0.10 },
            { bone: 'LeftFoot', radius: 0.07 },
            { bone: 'RightFoot', radius: 0.07 },
          ]
        : groundMode === 'knees'
        ? [
            { bone: 'LeftLeg', radius: 0.055 },
            { bone: 'RightLeg', radius: 0.055 },
            { bone: 'LeftToeEnd', radius: 0.02 },
            { bone: 'RightToeEnd', radius: 0.02 },
          ]
        : groundMode === 'allFours'
        ? [
            { bone: 'LeftHandMiddle1', radius: 0.02 },
            { bone: 'RightHandMiddle1', radius: 0.02 },
            { bone: 'LeftToeEnd', radius: 0.015 },
            { bone: 'RightToeEnd', radius: 0.015 },
            { bone: 'LeftLeg', radius: 0.055 },
            { bone: 'RightLeg', radius: 0.055 },
          ]
        : /* shoulders */ [
            { bone: 'Spine2', radius: 0.11 },
            { bone: 'Head', radius: 0.10 },
            { bone: 'LeftToeEnd', radius: 0.02 },
            { bone: 'RightToeEnd', radius: 0.02 },
          ];

    let minSurfaceY = Infinity;
    const tmp = new THREE.Vector3();
    for (const c of contactSpecs) {
      const b = bones[c.bone];
      if (!b) continue;
      b.getWorldPosition(tmp);
      const surfaceY = tmp.y - c.radius;
      if (surfaceY < minSurfaceY) {
        minSurfaceY = surfaceY;
      }
    }

    if (isFinite(minSurfaceY)) {
      const desiredMatY = 0.010 + (frame.groundOffset || 0);
      const deltaY = desiredMatY - minSurfaceY;
      hips.getWorldPosition(tmp);
      tmp.y += deltaY;
      if (hips.parent) {
        hips.position.copy(hips.parent.worldToLocal(tmp.clone()));
      } else {
        hips.position.y += deltaY * hipsToRootScale;
      }
    }
  }

  group.updateMatrixWorld(true);

  const quaternions: Record<string, THREE.Quaternion> = {};
  for (const [name, bone] of Object.entries(bones)) {
    quaternions[name] = bone.quaternion.clone();
  }

  return {
    quaternions,
    hipsPosition: hips ? hips.position.clone() : new THREE.Vector3(),
  };
}

/**
 * Bakes an AnatomicalPoseAnimation into a smooth THREE.AnimationClip directly targeting
 * the loaded GLB skeleton's normalized bone names (no colons).
 */
export function buildGLBAnimationClip(
  instructor: LoadedHumanInstructor,
  anim: AnatomicalPoseAnimation,
  mirrorSide: 'right' | 'left' = 'right'
): THREE.AnimationClip | null {
  if (!anim || anim.keyframes.length === 0) return null;

  const solvedFrames = anim.keyframes.map((kf) => ({
    time: kf.time,
    ...solvePoseFrame(instructor, kf.pose, anim.supportsSideMirror ? mirrorSide : 'right'),
  }));

  const times = solvedFrames.map((f) => f.time);
  const tracks: THREE.KeyframeTrack[] = [];

  if (instructor.bones.Hips) {
    const posValues: number[] = [];
    for (const f of solvedFrames) {
      posValues.push(f.hipsPosition.x, f.hipsPosition.y, f.hipsPosition.z);
    }
    tracks.push(new THREE.VectorKeyframeTrack('Hips.position', times, posValues));
  }

  for (const boneName of Object.keys(instructor.bones)) {
    const qValues: number[] = [];
    let differsFromRest = false;
    const restQ = instructor.restSnapshot[boneName]?.localQuaternion;

    for (const f of solvedFrames) {
      const q = f.quaternions[boneName] || restQ || new THREE.Quaternion();
      qValues.push(q.x, q.y, q.z, q.w);
      if (restQ && Math.abs(q.dot(restQ)) < 0.9999) {
        differsFromRest = true;
      }
    }

    if (differsFromRest || !boneName.includes('Hand') || boneName.endsWith('Hand')) {
      tracks.push(new THREE.QuaternionKeyframeTrack(`${boneName}.quaternion`, times, qValues));
    }
  }

  const duration = Math.max(0.5, times[times.length - 1] || 1);
  return new THREE.AnimationClip(`yoga_${anim.poseId}_${mirrorSide}`, duration, tracks);
}
