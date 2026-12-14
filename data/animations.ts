/**
 * YogaLife 3D Engine - Anatomical Yoga Animations (25 Poses)
 * Drives the 65-bone rigged human GLB instructor via PoseIKSolver
 * (world-space basis alignment + 2-bone analytical IK + mat-contact grounding).
 */

import * as THREE from 'three';
import { LoadedHumanInstructor } from '../components/3d/HumanInstructorGLB';
import {
  AnatomicalPoseAnimation,
  AnatomicalPoseFrame,
  buildGLBAnimationClip,
} from '../components/3d/PoseIKSolver';

export type { AnatomicalPoseAnimation, AnatomicalPoseFrame };

// Reusable neutral upright Tadasana base frame
const TADASANA_FRAME: AnatomicalPoseFrame = {
  groundMode: 'feet',
  hipsRotationDeg: [0, 0, 0],
  hipsPosition: [0, 0.94, 0],
  spineDeg: [-2, 0, 0],
  neckDeg: [0, 0, 0],
  leftLeg: {
    dir: {
      upperDir: [0.02, -1, 0],
      lowerDir: [0, -1, 0],
      pole: [0, 0, 1],
      endDir: [0, -0.35, 0.94],
      endNormal: [0, 1, 0],
    },
  },
  rightLeg: {
    dir: {
      upperDir: [-0.02, -1, 0],
      lowerDir: [0, -1, 0],
      pole: [0, 0, 1],
      endDir: [0, -0.35, 0.94],
      endNormal: [0, 1, 0],
    },
  },
  leftArm: {
    dir: {
      upperDir: [0.14, -0.98, 0.04],
      lowerDir: [0.10, -0.98, 0.14],
      pole: [0, 0, -1],
      endDir: [0.05, -0.98, 0.15],
      endNormal: [-1, 0, 0.25],
      handStyle: 'relaxed',
    },
  },
  rightArm: {
    dir: {
      upperDir: [-0.14, -0.98, 0.04],
      lowerDir: [-0.10, -0.98, 0.14],
      pole: [0, 0, -1],
      endDir: [-0.05, -0.98, 0.15],
      endNormal: [1, 0, 0.25],
      handStyle: 'relaxed',
    },
  },
};

const ANJALI_HEART_ARMS: Pick<AnatomicalPoseFrame, 'leftArm' | 'rightArm'> = {
  leftArm: {
    ik: {
      target: [0.02, 1.18, 0.20],
      pole: [0.5, -0.3, -0.8],
      endDir: [0, 0.85, 0.52],
      endNormal: [-1, 0, 0],
      handStyle: 'anjali',
    },
  },
  rightArm: {
    ik: {
      target: [-0.02, 1.18, 0.20],
      pole: [-0.5, -0.3, -0.8],
      endDir: [0, 0.85, 0.52],
      endNormal: [1, 0, 0],
      handStyle: 'anjali',
    },
  },
};

const OVERHEAD_PRAYER_ARMS: Pick<AnatomicalPoseFrame, 'leftArm' | 'rightArm'> = {
  leftArm: {
    ik: {
      target: [0.02, 1.72, 0.02],
      pole: [0.6, 0.1, -0.7],
      endDir: [0, 1, 0],
      endNormal: [-1, 0, 0],
      handStyle: 'anjali',
    },
  },
  rightArm: {
    ik: {
      target: [-0.02, 1.72, 0.02],
      pole: [-0.6, 0.1, -0.7],
      endDir: [0, 1, 0],
      endNormal: [1, 0, 0],
      handStyle: 'anjali',
    },
  },
};

export const poseAnimations: Record<string, AnatomicalPoseAnimation> = {
  // 1. Mountain Pose (Tādāsana)
  tadasana: {
    poseId: 'tadasana',
    loop: false,
    keyframes: [
      { time: 0, pose: TADASANA_FRAME },
      {
        time: 2.0,
        pose: {
          ...TADASANA_FRAME,
          spineDeg: [-5, 0, 0],
          leftArm: {
            dir: {
              upperDir: [0.16, -0.97, 0.02],
              lowerDir: [0.12, -0.97, 0.14],
              pole: [0, 0, -1],
              endDir: [0.08, -0.97, 0.18],
              endNormal: [0, 0, 1],
              handStyle: 'open',
            },
          },
          rightArm: {
            dir: {
              upperDir: [-0.16, -0.97, 0.02],
              lowerDir: [-0.12, -0.97, 0.14],
              pole: [0, 0, -1],
              endDir: [-0.08, -0.97, 0.18],
              endNormal: [0, 0, 1],
              handStyle: 'open',
            },
          },
        },
      },
      { time: 4.5, pose: { ...TADASANA_FRAME, spineDeg: [-4, 0, 0] } },
    ],
  },

  // 2. Tree Pose (Vṛkṣāsana) — supports left & right side
  vrikshasana: {
    poseId: 'vrikshasana',
    loop: false,
    supportsSideMirror: true,
    keyframes: [
      {
        time: 0,
        pose: {
          ...TADASANA_FRAME,
          ...ANJALI_HEART_ARMS,
          leftLeg: {
            dir: {
              upperDir: [0.52, -0.62, 0.58],
              lowerDir: [-0.38, -0.90, -0.18],
              pole: [0.80, 0.1, 0.58],
              endDir: [-0.35, -0.88, 0.3],
              endNormal: [0, 0.4, 0.9],
            },
          },
        },
      },
      {
        time: 1.4,
        pose: {
          ...TADASANA_FRAME,
          ...OVERHEAD_PRAYER_ARMS,
          spineDeg: [-4, 0, 0],
          leftLeg: {
            dir: {
              upperDir: [0.74, -0.25, 0.62],
              lowerDir: [-0.56, -0.78, -0.26],
              pole: [0.88, 0, 0.46],
              endDir: [-0.45, -0.88, 0.15],
              endNormal: [0, 0.3, 0.95],
            },
          },
        },
      },
      {
        time: 4.5,
        pose: {
          ...TADASANA_FRAME,
          ...OVERHEAD_PRAYER_ARMS,
          spineDeg: [-4, 0, 0],
          leftLeg: {
            dir: {
              upperDir: [0.74, -0.25, 0.62],
              lowerDir: [-0.56, -0.78, -0.26],
              pole: [0.88, 0, 0.46],
              endDir: [-0.45, -0.88, 0.15],
              endNormal: [0, 0.3, 0.95],
            },
          },
        },
      },
    ],
  },

  // 3. Triangle Pose (Trikoṇāsana) — supports left & right side
  trikonasana: {
    poseId: 'trikonasana',
    loop: false,
    supportsSideMirror: true,
    keyframes: [
      {
        time: 0,
        pose: {
          ...TADASANA_FRAME,
          hipsPosition: [0, 0.85, 0],
          leftLeg: {
            ik: { target: [0.42, 0.02, 0], pole: [0.4, 0, 0.9], endDir: [0.85, -0.3, 0.4] },
          },
          rightLeg: {
            ik: { target: [-0.42, 0.02, 0], pole: [-0.2, 0, 0.95], endDir: [-0.3, -0.35, 0.88] },
          },
          leftArm: {
            dir: { upperDir: [1, 0, 0], lowerDir: [1, 0, 0], pole: [0, 0, -1], handStyle: 'open' },
          },
          rightArm: {
            dir: { upperDir: [-1, 0, 0], lowerDir: [-1, 0, 0], pole: [0, 0, -1], handStyle: 'open' },
          },
        },
      },
      {
        time: 2.2,
        pose: {
          groundMode: 'feet',
          hipsPosition: [-0.04, 0.80, 0],
          hipsRotationDeg: [5, 0, -56],
          spineDeg: [0, 8, -28],
          neckDeg: [-8, -32, -12],
          leftLeg: {
            ik: { target: [0.44, 0.02, 0], pole: [0.4, 0.1, 0.9], endDir: [0.88, -0.3, 0.35] },
          },
          rightLeg: {
            ik: { target: [-0.44, 0.02, 0], pole: [-0.15, 0.1, 0.98], endDir: [-0.25, -0.35, 0.9] },
          },
          leftArm: {
            dir: {
              upperDir: [0.10, -0.99, 0.05],
              lowerDir: [0.06, -0.99, 0.05],
              pole: [0, 0, -1],
              endDir: [0, -1, 0],
              endNormal: [0, 0, 1],
              handStyle: 'open',
            },
          },
          rightArm: {
            dir: {
              upperDir: [-0.05, 0.99, 0.04],
              lowerDir: [-0.04, 0.99, 0.04],
              pole: [0, 0, -1],
              endDir: [0, 1, 0],
              endNormal: [0, 0, 1],
              handStyle: 'open',
            },
          },
        },
      },
      {
        time: 4.5,
        pose: {
          groundMode: 'feet',
          hipsPosition: [-0.04, 0.80, 0],
          hipsRotationDeg: [5, 0, -58],
          spineDeg: [0, 10, -30],
          neckDeg: [-8, -35, -14],
          leftLeg: {
            ik: { target: [0.44, 0.02, 0], pole: [0.4, 0.1, 0.9], endDir: [0.88, -0.3, 0.35] },
          },
          rightLeg: {
            ik: { target: [-0.44, 0.02, 0], pole: [-0.15, 0.1, 0.98], endDir: [-0.25, -0.35, 0.9] },
          },
          leftArm: {
            dir: {
              upperDir: [0.08, -0.99, 0.05],
              lowerDir: [0.05, -0.99, 0.05],
              pole: [0, 0, -1],
              endDir: [0, -1, 0],
              endNormal: [0, 0, 1],
              handStyle: 'open',
            },
          },
          rightArm: {
            dir: {
              upperDir: [-0.04, 0.99, 0.04],
              lowerDir: [-0.03, 0.99, 0.04],
              pole: [0, 0, -1],
              endDir: [0, 1, 0],
              endNormal: [0, 0, 1],
              handStyle: 'open',
            },
          },
        },
      },
    ],
  },

  // 4. Warrior I (Vīrabhadrāsana I) — supports left & right side
  'virabhadrasana-1': {
    poseId: 'virabhadrasana-1',
    loop: false,
    supportsSideMirror: true,
    keyframes: [
      { time: 0, pose: TADASANA_FRAME },
      {
        time: 2.2,
        pose: {
          groundMode: 'feet',
          hipsPosition: [0, 0.72, 0.02],
          hipsRotationDeg: [2, 0, 0],
          spineDeg: [-10, 0, 0],
          neckDeg: [-12, 0, 0],
          leftLeg: {
            ik: {
              target: [0.11, 0.03, 0.44],
              pole: [0.1, 0.4, 0.9],
              endDir: [0, -0.35, 0.94],
            },
          },
          rightLeg: {
            ik: {
              target: [-0.13, 0.03, -0.44],
              pole: [-0.1, 0.3, 0.95],
              endDir: [-0.45, -0.35, 0.82],
            },
          },
          leftArm: {
            ik: {
              target: [0.12, 1.54, 0.04],
              pole: [0.2, 0.2, -0.9],
              endDir: [0, 1, 0],
              endNormal: [-1, 0, 0],
              handStyle: 'open',
            },
          },
          rightArm: {
            ik: {
              target: [-0.12, 1.54, 0.04],
              pole: [-0.2, 0.2, -0.9],
              endDir: [0, 1, 0],
              endNormal: [1, 0, 0],
              handStyle: 'open',
            },
          },
        },
      },
      {
        time: 4.5,
        pose: {
          groundMode: 'feet',
          hipsPosition: [0, 0.70, 0.02],
          hipsRotationDeg: [2, 0, 0],
          spineDeg: [-12, 0, 0],
          neckDeg: [-14, 0, 0],
          leftLeg: {
            ik: {
              target: [0.11, 0.03, 0.46],
              pole: [0.1, 0.4, 0.9],
              endDir: [0, -0.35, 0.94],
            },
          },
          rightLeg: {
            ik: {
              target: [-0.13, 0.03, -0.46],
              pole: [-0.1, 0.3, 0.95],
              endDir: [-0.45, -0.35, 0.82],
            },
          },
          leftArm: {
            ik: {
              target: [0.10, 1.54, 0.04],
              pole: [0.2, 0.2, -0.9],
              endDir: [0, 1, 0],
              endNormal: [-1, 0, 0],
              handStyle: 'anjali',
            },
          },
          rightArm: {
            ik: {
              target: [-0.10, 1.54, 0.04],
              pole: [-0.2, 0.2, -0.9],
              endDir: [0, 1, 0],
              endNormal: [1, 0, 0],
              handStyle: 'anjali',
            },
          },
        },
      },
    ],
  },

  // 5. Warrior II (Vīrabhadrāsana II) — supports left & right side
  'virabhadrasana-2': {
    poseId: 'virabhadrasana-2',
    loop: false,
    supportsSideMirror: true,
    keyframes: [
      {
        time: 0,
        pose: {
          groundMode: 'feet',
          hipsPosition: [0.04, 0.80, 0],
          hipsRotationDeg: [0, 0, 0],
          spineDeg: [-2, 0, 0],
          neckDeg: [0, 40, 0],
          leftLeg: {
            ik: { target: [0.48, 0.03, 0.04], pole: [0.65, 0.3, 0.72], endDir: [0.92, -0.35, 0.15] },
          },
          rightLeg: {
            ik: { target: [-0.46, 0.03, 0], pole: [-0.2, 0.2, 0.95], endDir: [-0.25, -0.35, 0.90] },
          },
          leftArm: {
            dir: { upperDir: [0.95, -0.25, 0.05], lowerDir: [0.95, -0.25, 0.05], pole: [0, 0, -1], handStyle: 'open' },
          },
          rightArm: {
            dir: { upperDir: [-0.95, -0.25, 0.05], lowerDir: [-0.95, -0.25, 0.05], pole: [0, 0, -1], handStyle: 'open' },
          },
        },
      },
      {
        time: 1.4,
        pose: {
          groundMode: 'feet',
          hipsPosition: [0.08, 0.68, 0],
          hipsRotationDeg: [0, 0, 0],
          spineDeg: [-4, 0, 0],
          neckDeg: [0, 74, 0],
          leftLeg: {
            ik: {
              target: [0.54, 0.03, 0.04],
              pole: [0.65, 0.3, 0.72],
              endDir: [0.92, -0.35, 0.15],
            },
          },
          rightLeg: {
            ik: {
              target: [-0.48, 0.03, 0],
              pole: [-0.2, 0.2, 0.95],
              endDir: [-0.25, -0.35, 0.90],
            },
          },
          leftArm: {
            dir: {
              upperDir: [0.99, 0.04, 0.05],
              lowerDir: [0.99, 0.02, 0.05],
              pole: [0, 0, -1],
              endDir: [1, 0, 0],
              endNormal: [0, 1, 0],
              handStyle: 'open',
            },
          },
          rightArm: {
            dir: {
              upperDir: [-0.99, 0.04, 0.05],
              lowerDir: [-0.99, 0.02, 0.05],
              pole: [0, 0, -1],
              endDir: [-1, 0, 0],
              endNormal: [0, 1, 0],
              handStyle: 'open',
            },
          },
        },
      },
      {
        time: 4.5,
        pose: {
          groundMode: 'feet',
          hipsPosition: [0.08, 0.66, 0],
          hipsRotationDeg: [0, 0, 0],
          spineDeg: [-4, 0, 0],
          neckDeg: [0, 76, 0],
          leftLeg: {
            ik: {
              target: [0.54, 0.03, 0.04],
              pole: [0.65, 0.3, 0.72],
              endDir: [0.92, -0.35, 0.15],
            },
          },
          rightLeg: {
            ik: {
              target: [-0.48, 0.03, 0],
              pole: [-0.2, 0.2, 0.95],
              endDir: [-0.25, -0.35, 0.90],
            },
          },
          leftArm: {
            dir: {
              upperDir: [0.99, 0.02, 0.04],
              lowerDir: [0.99, 0.01, 0.04],
              pole: [0, 0, -1],
              endDir: [1, 0, 0],
              endNormal: [0, 1, 0],
              handStyle: 'open',
            },
          },
          rightArm: {
            dir: {
              upperDir: [-0.99, 0.02, 0.04],
              lowerDir: [-0.99, 0.01, 0.04],
              pole: [0, 0, -1],
              endDir: [-1, 0, 0],
              endNormal: [0, 1, 0],
              handStyle: 'open',
            },
          },
        },
      },
    ],
  },

  // 6. Downward-Facing Dog (Adho Mukha Śvānāsana)
  'adho-mukha-svanasana': {
    poseId: 'adho-mukha-svanasana',
    loop: false,
    keyframes: [
      {
        time: 0,
        pose: {
          groundMode: 'allFours',
          hipsPosition: [0, 0.56, -0.28],
          hipsRotationDeg: [88, 0, 0],
          spineDeg: [6, 0, 0],
          neckDeg: [10, 0, 0],
          leftLeg: {
            dir: { upperDir: [0, -0.95, -0.2], lowerDir: [0, -0.15, -0.98], pole: [0, 0.5, 1] },
          },
          rightLeg: {
            dir: { upperDir: [0, -0.95, -0.2], lowerDir: [0, -0.15, -0.98], pole: [0, 0.5, 1] },
          },
          leftArm: {
            ik: {
              target: [0.17, 0.02, 0.36],
              pole: [0.1, 0.3, -0.95],
              endDir: [0, 0, 1],
              endNormal: [0, 1, 0],
              handStyle: 'mat',
            },
          },
          rightArm: {
            ik: {
              target: [-0.17, 0.02, 0.36],
              pole: [-0.1, 0.3, -0.95],
              endDir: [0, 0, 1],
              endNormal: [0, 1, 0],
              handStyle: 'mat',
            },
          },
        },
      },
      {
        time: 2.4,
        pose: {
          groundMode: 'allFours',
          hipsPosition: [0, 0.78, -0.12],
          hipsRotationDeg: [122, 0, 0],
          spineDeg: [8, 0, 0],
          neckDeg: [6, 0, 0],
          leftLeg: {
            ik: {
              target: [0.11, 0.02, -0.56],
              pole: [0.05, 0.5, 0.85],
              endDir: [0, -0.35, 0.94],
            },
          },
          rightLeg: {
            ik: {
              target: [-0.11, 0.02, -0.56],
              pole: [-0.05, 0.5, 0.85],
              endDir: [0, -0.35, 0.94],
            },
          },
          leftArm: {
            ik: {
              target: [0.17, 0.02, 0.60],
              pole: [0.1, 0.5, -0.85],
              endDir: [0, -0.1, 1],
              endNormal: [0, 1, 0],
              handStyle: 'mat',
            },
          },
          rightArm: {
            ik: {
              target: [-0.17, 0.02, 0.60],
              pole: [-0.1, 0.5, -0.85],
              endDir: [0, -0.1, 1],
              endNormal: [0, 1, 0],
              handStyle: 'mat',
            },
          },
        },
      },
      {
        time: 4.5,
        pose: {
          groundMode: 'allFours',
          hipsPosition: [0, 0.80, -0.12],
          hipsRotationDeg: [124, 0, 0],
          spineDeg: [6, 0, 0],
          neckDeg: [6, 0, 0],
          leftLeg: {
            ik: {
              target: [0.11, 0.02, -0.56],
              pole: [0.05, 0.5, 0.85],
              endDir: [0, -0.35, 0.94],
            },
          },
          rightLeg: {
            ik: {
              target: [-0.11, 0.02, -0.56],
              pole: [-0.05, 0.5, 0.85],
              endDir: [0, -0.35, 0.94],
            },
          },
          leftArm: {
            ik: {
              target: [0.17, 0.02, 0.60],
              pole: [0.1, 0.5, -0.85],
              endDir: [0, -0.1, 1],
              endNormal: [0, 1, 0],
              handStyle: 'mat',
            },
          },
          rightArm: {
            ik: {
              target: [-0.17, 0.02, 0.60],
              pole: [-0.1, 0.5, -0.85],
              endDir: [0, -0.1, 1],
              endNormal: [0, 1, 0],
              handStyle: 'mat',
            },
          },
        },
      },
    ],
  },

  // 7. Cobra Pose (Bhujaṅgāsana)
  bhujangasana: {
    poseId: 'bhujangasana',
    loop: false,
    keyframes: [
      {
        time: 0,
        pose: {
          groundMode: 'prone',
          hipsPosition: [0, 0.11, -0.12],
          hipsRotationDeg: [88, 0, 0],
          spineDeg: [0, 0, 0],
          neckDeg: [-15, 0, 0],
          leftLeg: {
            dir: { upperDir: [0.04, 0, -1], lowerDir: [0.02, 0, -1], pole: [0, 1, 0], endDir: [0, -0.2, -1] },
          },
          rightLeg: {
            dir: { upperDir: [-0.04, 0, -1], lowerDir: [-0.02, 0, -1], pole: [0, 1, 0], endDir: [0, -0.2, -1] },
          },
          leftArm: {
            ik: { target: [0.18, 0.03, 0.25], pole: [0.25, 0.8, -0.4], endDir: [0, 0, 1], endNormal: [0, 1, 0], handStyle: 'mat' },
          },
          rightArm: {
            ik: { target: [-0.18, 0.03, 0.25], pole: [-0.25, 0.8, -0.4], endDir: [0, 0, 1], endNormal: [0, 1, 0], handStyle: 'mat' },
          },
        },
      },
      {
        time: 2.5,
        pose: {
          groundMode: 'prone',
          hipsPosition: [0, 0.11, -0.12],
          hipsRotationDeg: [76, 0, 0],
          spineDeg: [-44, 0, 0],
          neckDeg: [-20, 0, 0],
          leftLeg: {
            dir: { upperDir: [0.04, -0.04, -1], lowerDir: [0.02, -0.02, -1], pole: [0, 1, 0], endDir: [0, -0.2, -1] },
          },
          rightLeg: {
            dir: { upperDir: [-0.04, -0.04, -1], lowerDir: [-0.02, -0.02, -1], pole: [0, 1, 0], endDir: [0, -0.2, -1] },
          },
          leftArm: {
            ik: { target: [0.18, 0.03, 0.26], pole: [0.22, 0.4, -0.85], endDir: [0, 0, 1], endNormal: [0, 1, 0], handStyle: 'mat' },
          },
          rightArm: {
            ik: { target: [-0.18, 0.03, 0.26], pole: [-0.22, 0.4, -0.85], endDir: [0, 0, 1], endNormal: [0, 1, 0], handStyle: 'mat' },
          },
        },
      },
      {
        time: 4.5,
        pose: {
          groundMode: 'prone',
          hipsPosition: [0, 0.11, -0.12],
          hipsRotationDeg: [74, 0, 0],
          spineDeg: [-48, 0, 0],
          neckDeg: [-22, 0, 0],
          leftLeg: {
            dir: { upperDir: [0.04, -0.04, -1], lowerDir: [0.02, -0.02, -1], pole: [0, 1, 0], endDir: [0, -0.2, -1] },
          },
          rightLeg: {
            dir: { upperDir: [-0.04, -0.04, -1], lowerDir: [-0.02, -0.02, -1], pole: [0, 1, 0], endDir: [0, -0.2, -1] },
          },
          leftArm: {
            ik: { target: [0.18, 0.03, 0.26], pole: [0.22, 0.4, -0.85], endDir: [0, 0, 1], endNormal: [0, 1, 0], handStyle: 'mat' },
          },
          rightArm: {
            ik: { target: [-0.18, 0.03, 0.26], pole: [-0.22, 0.4, -0.85], endDir: [0, 0, 1], endNormal: [0, 1, 0], handStyle: 'mat' },
          },
        },
      },
    ],
  },

  // 8. Child's Pose (Bālāsana)
  balasana: {
    poseId: 'balasana',
    loop: false,
    keyframes: [
      {
        time: 0,
        pose: {
          groundMode: 'knees',
          hipsPosition: [0, 0.26, -0.24],
          hipsRotationDeg: [24, 0, 0],
          spineDeg: [14, 0, 0],
          leftLeg: {
            dir: { upperDir: [0.14, -0.3, 0.94], lowerDir: [0.08, -0.08, -0.99], pole: [0.2, 1, 0.3], endDir: [0, -0.2, -1] },
          },
          rightLeg: {
            dir: { upperDir: [-0.14, -0.3, 0.94], lowerDir: [-0.08, -0.08, -0.99], pole: [-0.2, 1, 0.3], endDir: [0, -0.2, -1] },
          },
          leftArm: {
            ik: { target: [0.16, 0.04, 0.32], pole: [0.3, 0.6, -0.5], endDir: [0, 0, 1], handStyle: 'mat' },
          },
          rightArm: {
            ik: { target: [-0.16, 0.04, 0.32], pole: [-0.3, 0.6, -0.5], endDir: [0, 0, 1], handStyle: 'mat' },
          },
        },
      },
      {
        time: 2.2,
        pose: {
          groundMode: 'knees',
          hipsPosition: [0, 0.22, -0.28],
          hipsRotationDeg: [76, 0, 0],
          spineDeg: [28, 0, 0],
          neckDeg: [10, 0, 0],
          leftLeg: {
            dir: { upperDir: [0.16, -0.22, 0.96], lowerDir: [0.06, -0.06, -0.99], pole: [0.2, 1, 0.3], endDir: [0, -0.2, -1] },
          },
          rightLeg: {
            dir: { upperDir: [-0.16, -0.22, 0.96], lowerDir: [-0.06, -0.06, -0.99], pole: [-0.2, 1, 0.3], endDir: [0, -0.2, -1] },
          },
          leftArm: {
            ik: { target: [0.15, 0.03, 0.56], pole: [0.3, 0.6, -0.3], endDir: [0, 0, 1], endNormal: [0, 1, 0], handStyle: 'mat' },
          },
          rightArm: {
            ik: { target: [-0.15, 0.03, 0.56], pole: [-0.3, 0.6, -0.3], endDir: [0, 0, 1], endNormal: [0, 1, 0], handStyle: 'mat' },
          },
        },
      },
      {
        time: 4.5,
        pose: {
          groundMode: 'knees',
          hipsPosition: [0, 0.22, -0.28],
          hipsRotationDeg: [78, 0, 0],
          spineDeg: [30, 0, 0],
          neckDeg: [12, 0, 0],
          leftLeg: {
            dir: { upperDir: [0.16, -0.22, 0.96], lowerDir: [0.06, -0.06, -0.99], pole: [0.2, 1, 0.3], endDir: [0, -0.2, -1] },
          },
          rightLeg: {
            dir: { upperDir: [-0.16, -0.22, 0.96], lowerDir: [-0.06, -0.06, -0.99], pole: [-0.2, 1, 0.3], endDir: [0, -0.2, -1] },
          },
          leftArm: {
            ik: { target: [0.15, 0.03, 0.56], pole: [0.3, 0.6, -0.3], endDir: [0, 0, 1], endNormal: [0, 1, 0], handStyle: 'mat' },
          },
          rightArm: {
            ik: { target: [-0.15, 0.03, 0.56], pole: [-0.3, 0.6, -0.3], endDir: [0, 0, 1], endNormal: [0, 1, 0], handStyle: 'mat' },
          },
        },
      },
    ],
  },

  // 9. Thunderbolt Pose (Vajrāsana)
  vajrasana: {
    poseId: 'vajrasana',
    loop: false,
    keyframes: [
      {
        time: 0,
        pose: {
          groundMode: 'knees',
          hipsPosition: [0, 0.32, -0.10],
          hipsRotationDeg: [0, 0, 0],
          spineDeg: [-2, 0, 0],
          leftLeg: {
            dir: { upperDir: [0.08, -0.38, 0.92], lowerDir: [0.06, -0.08, -0.99], pole: [0, 1, 0.3], endDir: [0, -0.2, -1] },
          },
          rightLeg: {
            dir: { upperDir: [-0.08, -0.38, 0.92], lowerDir: [-0.06, -0.08, -0.99], pole: [0, 1, 0.3], endDir: [0, -0.2, -1] },
          },
          leftArm: {
            ik: { target: [0.14, 0.28, 0.16], pole: [0.4, 0.1, -0.9], endDir: [0, -0.2, 0.98], endNormal: [0, 1, 0], handStyle: 'relaxed' },
          },
          rightArm: {
            ik: { target: [-0.14, 0.28, 0.16], pole: [-0.4, 0.1, -0.9], endDir: [0, -0.2, 0.98], endNormal: [0, 1, 0], handStyle: 'relaxed' },
          },
        },
      },
      {
        time: 2.5,
        pose: {
          groundMode: 'knees',
          hipsPosition: [0, 0.24, -0.12],
          hipsRotationDeg: [0, 0, 0],
          spineDeg: [-5, 0, 0],
          neckDeg: [2, 0, 0],
          leftLeg: {
            dir: { upperDir: [0.08, -0.28, 0.96], lowerDir: [0.05, -0.06, -0.99], pole: [0, 1, 0.3], endDir: [0, -0.2, -1] },
          },
          rightLeg: {
            dir: { upperDir: [-0.08, -0.28, 0.96], lowerDir: [-0.05, -0.06, -0.99], pole: [0, 1, 0.3], endDir: [0, -0.2, -1] },
          },
          leftArm: {
            ik: { target: [0.14, 0.22, 0.16], pole: [0.4, 0.1, -0.9], endDir: [0, -0.2, 0.98], endNormal: [0, 1, 0], handStyle: 'relaxed' },
          },
          rightArm: {
            ik: { target: [-0.14, 0.22, 0.16], pole: [-0.4, 0.1, -0.9], endDir: [0, -0.2, 0.98], endNormal: [0, 1, 0], handStyle: 'relaxed' },
          },
        },
      },
    ],
  },

  // 10. Lotus Pose (Padmāsana)
  padmasana: {
    poseId: 'padmasana',
    loop: false,
    keyframes: [
      {
        time: 0,
        pose: {
          groundMode: 'seated',
          hipsPosition: [0, 0.12, 0],
          hipsRotationDeg: [0, 0, 0],
          spineDeg: [-3, 0, 0],
          leftLeg: {
            dir: { upperDir: [0.70, -0.14, 0.70], lowerDir: [-0.78, 0.14, 0.60], pole: [0.6, 0.7, 0.4] },
          },
          rightLeg: {
            dir: { upperDir: [-0.70, -0.14, 0.70], lowerDir: [0.78, 0.14, 0.60], pole: [-0.6, 0.7, 0.4] },
          },
          leftArm: {
            ik: { target: [0.27, 0.20, 0.22], pole: [0.6, 0, -0.7], endDir: [0.2, -0.2, 0.95], endNormal: [0, -1, 0], handStyle: 'chin' },
          },
          rightArm: {
            ik: { target: [-0.27, 0.20, 0.22], pole: [-0.6, 0, -0.7], endDir: [-0.2, -0.2, 0.95], endNormal: [0, -1, 0], handStyle: 'chin' },
          },
        },
      },
      {
        time: 2.5,
        pose: {
          groundMode: 'seated',
          hipsPosition: [0, 0.12, 0],
          hipsRotationDeg: [0, 0, 0],
          spineDeg: [-5, 0, 0],
          neckDeg: [2, 0, 0],
          leftLeg: {
            dir: { upperDir: [0.74, -0.12, 0.66], lowerDir: [-0.82, 0.18, 0.54], pole: [0.6, 0.75, 0.35] },
          },
          rightLeg: {
            dir: { upperDir: [-0.74, -0.12, 0.66], lowerDir: [0.82, 0.18, 0.54], pole: [-0.6, 0.75, 0.35] },
          },
          leftArm: {
            ik: { target: [0.28, 0.20, 0.22], pole: [0.6, 0, -0.7], endDir: [0.2, -0.15, 0.96], endNormal: [0, -1, 0], handStyle: 'chin' },
          },
          rightArm: {
            ik: { target: [-0.28, 0.20, 0.22], pole: [-0.6, 0, -0.7], endDir: [-0.2, -0.15, 0.96], endNormal: [0, -1, 0], handStyle: 'chin' },
          },
        },
      },
    ],
  },

  // 11. Easy Pose (Sukhāsana)
  sukhasana: {
    poseId: 'sukhasana',
    loop: false,
    keyframes: [
      {
        time: 0,
        pose: {
          groundMode: 'seated',
          hipsPosition: [0, 0.12, 0],
          hipsRotationDeg: [0, 0, 0],
          spineDeg: [-2, 0, 0],
          leftLeg: {
            dir: { upperDir: [0.64, -0.18, 0.74], lowerDir: [-0.76, -0.12, 0.62], pole: [0.5, 0.8, 0.3] },
          },
          rightLeg: {
            dir: { upperDir: [-0.64, -0.18, 0.74], lowerDir: [0.76, -0.12, 0.62], pole: [-0.5, 0.8, 0.3] },
          },
          leftArm: {
            ik: { target: [0.24, 0.21, 0.22], pole: [0.55, 0, -0.7], endDir: [0.15, -0.2, 0.96], endNormal: [0, -1, 0], handStyle: 'chin' },
          },
          rightArm: {
            ik: { target: [-0.24, 0.21, 0.22], pole: [-0.55, 0, -0.7], endDir: [-0.15, -0.2, 0.96], endNormal: [0, -1, 0], handStyle: 'chin' },
          },
        },
      },
      {
        time: 2.5,
        pose: {
          groundMode: 'seated',
          hipsPosition: [0, 0.12, 0],
          hipsRotationDeg: [0, 0, 0],
          spineDeg: [-5, 0, 0],
          neckDeg: [2, 0, 0],
          leftLeg: {
            dir: { upperDir: [0.66, -0.16, 0.72], lowerDir: [-0.78, -0.10, 0.60], pole: [0.5, 0.8, 0.3] },
          },
          rightLeg: {
            dir: { upperDir: [-0.66, -0.16, 0.72], lowerDir: [0.78, -0.10, 0.60], pole: [-0.5, 0.8, 0.3] },
          },
          leftArm: {
            ik: { target: [0.24, 0.21, 0.22], pole: [0.55, 0, -0.7], endDir: [0.15, -0.2, 0.96], endNormal: [0, -1, 0], handStyle: 'chin' },
          },
          rightArm: {
            ik: { target: [-0.24, 0.21, 0.22], pole: [-0.55, 0, -0.7], endDir: [-0.15, -0.2, 0.96], endNormal: [0, -1, 0], handStyle: 'chin' },
          },
        },
      },
    ],
  },

  // 12. Bridge Pose (Setu Bandhāsana)
  'setu-bandhasana': {
    poseId: 'setu-bandhasana',
    loop: false,
    keyframes: [
      {
        time: 0,
        pose: {
          groundMode: 'supine',
          hipsPosition: [0, 0.12, 0],
          hipsRotationDeg: [-90, 0, 0],
          spineDeg: [0, 0, 0],
          leftLeg: {
            ik: { target: [0.13, 0.03, 0.42], pole: [0.1, 1, 0.1], endDir: [0, -0.2, 0.98] },
          },
          rightLeg: {
            ik: { target: [-0.13, 0.03, 0.42], pole: [-0.1, 1, 0.1], endDir: [0, -0.2, 0.98] },
          },
          leftArm: {
            ik: { target: [0.20, 0.03, 0.22], pole: [0.4, 0.2, -0.8], endDir: [0, 0, 1], endNormal: [0, 1, 0], handStyle: 'mat' },
          },
          rightArm: {
            ik: { target: [-0.20, 0.03, 0.22], pole: [-0.4, 0.2, -0.8], endDir: [0, 0, 1], endNormal: [0, 1, 0], handStyle: 'mat' },
          },
        },
      },
      {
        time: 2.5,
        pose: {
          groundMode: 'supine',
          hipsPosition: [0, 0.34, 0.04],
          hipsRotationDeg: [-68, 0, 0],
          spineDeg: [-22, 0, 0],
          leftLeg: {
            ik: { target: [0.13, 0.03, 0.42], pole: [0.1, 1, 0.2], endDir: [0, -0.2, 0.98] },
          },
          rightLeg: {
            ik: { target: [-0.13, 0.03, 0.42], pole: [-0.1, 1, 0.2], endDir: [0, -0.2, 0.98] },
          },
          leftArm: {
            ik: { target: [0.16, 0.03, 0.24], pole: [0.3, 0.1, -0.9], endDir: [0, 0, 1], endNormal: [0, 1, 0], handStyle: 'mat' },
          },
          rightArm: {
            ik: { target: [-0.16, 0.03, 0.24], pole: [-0.3, 0.1, -0.9], endDir: [0, 0, 1], endNormal: [0, 1, 0], handStyle: 'mat' },
          },
        },
      },
      {
        time: 4.5,
        pose: {
          groundMode: 'supine',
          hipsPosition: [0, 0.36, 0.04],
          hipsRotationDeg: [-66, 0, 0],
          spineDeg: [-24, 0, 0],
          leftLeg: {
            ik: { target: [0.13, 0.03, 0.42], pole: [0.1, 1, 0.2], endDir: [0, -0.2, 0.98] },
          },
          rightLeg: {
            ik: { target: [-0.13, 0.03, 0.42], pole: [-0.1, 1, 0.2], endDir: [0, -0.2, 0.98] },
          },
          leftArm: {
            ik: { target: [0.16, 0.03, 0.24], pole: [0.3, 0.1, -0.9], endDir: [0, 0, 1], endNormal: [0, 1, 0], handStyle: 'mat' },
          },
          rightArm: {
            ik: { target: [-0.16, 0.03, 0.24], pole: [-0.3, 0.1, -0.9], endDir: [0, 0, 1], endNormal: [0, 1, 0], handStyle: 'mat' },
          },
        },
      },
    ],
  },

  // 13. Bow Pose (Dhanurāsana)
  dhanurasana: {
    poseId: 'dhanurasana',
    loop: false,
    keyframes: [
      {
        time: 0,
        pose: {
          groundMode: 'prone',
          hipsPosition: [0, 0.11, 0],
          hipsRotationDeg: [88, 0, 0],
          spineDeg: [-10, 0, 0],
          leftLeg: {
            dir: { upperDir: [0.08, 0.08, -0.99], lowerDir: [0.06, 0.92, -0.38], pole: [0, -1, 0] },
          },
          rightLeg: {
            dir: { upperDir: [-0.08, 0.08, -0.99], lowerDir: [-0.06, 0.92, -0.38], pole: [0, -1, 0] },
          },
          leftArm: {
            ik: { target: [0.13, 0.36, -0.38], pole: [0.3, 0.8, -0.2], handStyle: 'grip' },
          },
          rightArm: {
            ik: { target: [-0.13, 0.36, -0.38], pole: [-0.3, 0.8, -0.2], handStyle: 'grip' },
          },
        },
      },
      {
        time: 2.5,
        pose: {
          groundMode: 'prone',
          hipsPosition: [0, 0.13, 0],
          hipsRotationDeg: [72, 0, 0],
          spineDeg: [-46, 0, 0],
          neckDeg: [-18, 0, 0],
          leftLeg: {
            dir: { upperDir: [0.10, 0.38, -0.92], lowerDir: [0.08, 0.96, 0.26], pole: [0, -0.5, -0.8] },
          },
          rightLeg: {
            dir: { upperDir: [-0.10, 0.38, -0.92], lowerDir: [-0.08, 0.96, 0.26], pole: [0, -0.5, -0.8] },
          },
          leftArm: {
            ik: { target: [0.13, 0.56, -0.26], pole: [0.3, 0.8, -0.2], handStyle: 'grip' },
          },
          rightArm: {
            ik: { target: [-0.13, 0.56, -0.26], pole: [-0.3, 0.8, -0.2], handStyle: 'grip' },
          },
        },
      },
    ],
  },

  // 14. Seated Forward Bend (Paśchimottānāsana)
  paschimottanasana: {
    poseId: 'paschimottanasana',
    loop: false,
    keyframes: [
      {
        time: 0,
        pose: {
          groundMode: 'seated',
          hipsPosition: [0, 0.11, -0.15],
          hipsRotationDeg: [0, 0, 0],
          spineDeg: [0, 0, 0],
          leftLeg: {
            dir: { upperDir: [0.04, -0.02, 1], lowerDir: [0.02, 0, 1], pole: [0, 1, 0], endDir: [0, 0.95, 0.3] },
          },
          rightLeg: {
            dir: { upperDir: [-0.04, -0.02, 1], lowerDir: [-0.02, 0, 1], pole: [0, 1, 0], endDir: [0, 0.95, 0.3] },
          },
          leftArm: {
            ik: { target: [0.14, 0.62, 0.15], pole: [0.4, 0.2, -0.8], handStyle: 'open' },
          },
          rightArm: {
            ik: { target: [-0.14, 0.62, 0.15], pole: [-0.4, 0.2, -0.8], handStyle: 'open' },
          },
        },
      },
      {
        time: 2.5,
        pose: {
          groundMode: 'seated',
          hipsPosition: [0, 0.11, -0.15],
          hipsRotationDeg: [56, 0, 0],
          spineDeg: [34, 0, 0],
          neckDeg: [14, 0, 0],
          leftLeg: {
            dir: { upperDir: [0.04, -0.02, 1], lowerDir: [0.02, 0, 1], pole: [0, 1, 0], endDir: [0, 0.95, 0.3] },
          },
          rightLeg: {
            dir: { upperDir: [-0.04, -0.02, 1], lowerDir: [-0.02, 0, 1], pole: [0, 1, 0], endDir: [0, 0.95, 0.3] },
          },
          leftArm: {
            ik: { target: [0.11, 0.12, 0.56], pole: [0.3, 0.4, -0.6], endDir: [0, 0, 1], handStyle: 'grip' },
          },
          rightArm: {
            ik: { target: [-0.11, 0.12, 0.56], pole: [-0.3, 0.4, -0.6], endDir: [0, 0, 1], handStyle: 'grip' },
          },
        },
      },
    ],
  },

  // 15. Camel Pose (Uṣṭrāsana)
  ustrasana: {
    poseId: 'ustrasana',
    loop: false,
    keyframes: [
      {
        time: 0,
        pose: {
          groundMode: 'knees',
          hipsPosition: [0, 0.50, 0.05],
          hipsRotationDeg: [0, 0, 0],
          spineDeg: [0, 0, 0],
          leftLeg: {
            dir: { upperDir: [0.05, -0.99, 0.08], lowerDir: [0.03, -0.08, -0.99], pole: [0, 1, 0.4], endDir: [0, -0.2, -1] },
          },
          rightLeg: {
            dir: { upperDir: [-0.05, -0.99, 0.08], lowerDir: [-0.03, -0.08, -0.99], pole: [0, 1, 0.4], endDir: [0, -0.2, -1] },
          },
          leftArm: TADASANA_FRAME.leftArm,
          rightArm: TADASANA_FRAME.rightArm,
        },
      },
      {
        time: 2.6,
        pose: {
          groundMode: 'knees',
          hipsPosition: [0, 0.50, 0.10],
          hipsRotationDeg: [-26, 0, 0],
          spineDeg: [-48, 0, 0],
          neckDeg: [-22, 0, 0],
          leftLeg: {
            dir: { upperDir: [0.05, -0.99, 0.12], lowerDir: [0.03, -0.08, -0.99], pole: [0, 1, 0.4], endDir: [0, -0.2, -1] },
          },
          rightLeg: {
            dir: { upperDir: [-0.05, -0.99, 0.12], lowerDir: [-0.03, -0.08, -0.99], pole: [0, 1, 0.4], endDir: [0, -0.2, -1] },
          },
          leftArm: {
            ik: { target: [0.14, 0.14, -0.32], pole: [0.2, 0.2, -0.95], handStyle: 'grip' },
          },
          rightArm: {
            ik: { target: [-0.14, 0.14, -0.32], pole: [-0.2, 0.2, -0.95], handStyle: 'grip' },
          },
        },
      },
    ],
  },

  // 16. Dancer Pose (Naṭarājāsana) — supports left & right side
  natarajasana: {
    poseId: 'natarajasana',
    loop: false,
    supportsSideMirror: true,
    keyframes: [
      { time: 0, pose: TADASANA_FRAME },
      {
        time: 2.5,
        pose: {
          groundMode: 'feet',
          hipsPosition: [0, 0.94, 0],
          hipsRotationDeg: [28, 0, 0],
          spineDeg: [-24, 0, 0],
          neckDeg: [-10, 0, 0],
          rightLeg: TADASANA_FRAME.rightLeg,
          leftLeg: {
            dir: {
              upperDir: [0.06, -0.22, -0.97],
              lowerDir: [0.04, 0.94, -0.32],
              pole: [0, -0.4, -0.9],
              endDir: [0, 0.7, -0.7],
            },
          },
          leftArm: {
            ik: { target: [0.10, 0.96, -0.44], pole: [0.3, 0.6, -0.6], handStyle: 'grip' },
          },
          rightArm: {
            dir: {
              upperDir: [-0.06, 0.52, 0.85],
              lowerDir: [-0.04, 0.56, 0.82],
              pole: [0, -0.5, 0.5],
              endDir: [0, 0.6, 0.8],
              handStyle: 'chin',
            },
          },
        },
      },
    ],
  },

  // 17. Eagle Pose (Garuḍāsana) — supports left & right side
  garudasana: {
    poseId: 'garudasana',
    loop: false,
    supportsSideMirror: true,
    keyframes: [
      { time: 0, pose: TADASANA_FRAME },
      {
        time: 2.4,
        pose: {
          groundMode: 'feet',
          hipsPosition: [0, 0.82, 0],
          hipsRotationDeg: [8, 0, 0],
          spineDeg: [-4, 0, 0],
          rightLeg: {
            ik: { target: [-0.04, 0.02, 0.02], pole: [0, 0.3, 0.95] },
          },
          leftLeg: {
            dir: {
              upperDir: [-0.36, -0.72, 0.58],
              lowerDir: [0.22, -0.94, -0.24],
              pole: [-0.4, 0.3, 0.85],
            },
          },
          leftArm: {
            ik: { target: [-0.02, 1.24, 0.28], pole: [0, -0.8, 0.5], endDir: [0, 1, 0], handStyle: 'anjali' },
          },
          rightArm: {
            ik: { target: [0.02, 1.24, 0.25], pole: [0, -0.8, 0.5], endDir: [0, 1, 0], handStyle: 'anjali' },
          },
        },
      },
    ],
  },

  // 18. Boat Pose (Naukāsana)
  naukasana: {
    poseId: 'naukasana',
    loop: false,
    keyframes: [
      {
        time: 0,
        pose: {
          groundMode: 'seated',
          hipsPosition: [0, 0.11, -0.05],
          hipsRotationDeg: [-15, 0, 0],
          leftLeg: { dir: { upperDir: [0.06, 0.25, 0.96], lowerDir: [0.04, 0.15, 0.98], pole: [0, 1, 0] } },
          rightLeg: { dir: { upperDir: [-0.06, 0.25, 0.96], lowerDir: [-0.04, 0.15, 0.98], pole: [0, 1, 0] } },
          leftArm: { dir: { upperDir: [0.1, -0.2, 0.97], lowerDir: [0.08, 0.1, 0.99], pole: [0, -1, 0], handStyle: 'open' } },
          rightArm: { dir: { upperDir: [-0.1, -0.2, 0.97], lowerDir: [-0.08, 0.1, 0.99], pole: [0, -1, 0], handStyle: 'open' } },
        },
      },
      {
        time: 2.2,
        pose: {
          groundMode: 'seated',
          hipsPosition: [0, 0.11, -0.05],
          hipsRotationDeg: [-38, 0, 0],
          spineDeg: [6, 0, 0],
          neckDeg: [10, 0, 0],
          leftLeg: { dir: { upperDir: [0.06, 0.65, 0.76], lowerDir: [0.04, 0.65, 0.76], pole: [0, 1, -0.2] } },
          rightLeg: { dir: { upperDir: [-0.06, 0.65, 0.76], lowerDir: [-0.04, 0.65, 0.76], pole: [0, 1, -0.2] } },
          leftArm: { dir: { upperDir: [0.08, 0.05, 0.99], lowerDir: [0.06, 0.06, 0.99], pole: [0, -1, 0], handStyle: 'open' } },
          rightArm: { dir: { upperDir: [-0.08, 0.05, 0.99], lowerDir: [-0.06, 0.06, 0.99], pole: [0, -1, 0], handStyle: 'open' } },
        },
      },
    ],
  },

  // 19. Shoulder Stand (Sarvāṅgāsana)
  sarvangasana: {
    poseId: 'sarvangasana',
    loop: false,
    keyframes: [
      {
        time: 0,
        pose: {
          groundMode: 'shoulders',
          hipsPosition: [0, 0.36, 0],
          hipsRotationDeg: [-135, 0, 0],
          spineDeg: [8, 0, 0],
          leftLeg: { dir: { upperDir: [0.06, 0.95, 0.30], lowerDir: [0.05, 0.95, 0.30], pole: [0, 0, -1] } },
          rightLeg: { dir: { upperDir: [-0.06, 0.95, 0.30], lowerDir: [-0.05, 0.95, 0.30], pole: [0, 0, -1] } },
          leftArm: { ik: { target: [0.14, 0.38, 0.02], pole: [0.25, -0.8, 0.3], handStyle: 'mat' } },
          rightArm: { ik: { target: [-0.14, 0.38, 0.02], pole: [-0.25, -0.8, 0.3], handStyle: 'mat' } },
        },
      },
      {
        time: 2.6,
        pose: {
          groundMode: 'shoulders',
          hipsPosition: [0, 0.56, 0],
          hipsRotationDeg: [-176, 0, 0],
          spineDeg: [-4, 0, 0],
          leftLeg: { dir: { upperDir: [0.05, 1, 0], lowerDir: [0.04, 1, 0], pole: [0, 0, -1] } },
          rightLeg: { dir: { upperDir: [-0.05, 1, 0], lowerDir: [-0.04, 1, 0], pole: [0, 0, -1] } },
          leftArm: { ik: { target: [0.13, 0.50, -0.02], pole: [0.25, -0.8, 0.25], handStyle: 'mat' } },
          rightArm: { ik: { target: [-0.13, 0.50, -0.02], pole: [-0.25, -0.8, 0.25], handStyle: 'mat' } },
        },
      },
    ],
  },

  // 20. Plow Pose (Halāsana)
  halasana: {
    poseId: 'halasana',
    loop: false,
    keyframes: [
      {
        time: 0,
        pose: {
          groundMode: 'shoulders',
          hipsPosition: [0, 0.56, 0],
          hipsRotationDeg: [-175, 0, 0],
          leftLeg: { dir: { upperDir: [0.06, 0.96, -0.25], lowerDir: [0.05, 0.96, -0.25], pole: [0, 0, -1] } },
          rightLeg: { dir: { upperDir: [-0.06, 0.96, -0.25], lowerDir: [-0.05, 0.96, -0.25], pole: [0, 0, -1] } },
          leftArm: { ik: { target: [0.16, 0.03, 0.35], pole: [0.3, 0.2, 0.8], handStyle: 'mat' } },
          rightArm: { ik: { target: [-0.16, 0.03, 0.35], pole: [-0.3, 0.2, 0.8], handStyle: 'mat' } },
        },
      },
      {
        time: 2.6,
        pose: {
          groundMode: 'shoulders',
          hipsPosition: [0, 0.52, -0.06],
          hipsRotationDeg: [-202, 0, 0],
          spineDeg: [18, 0, 0],
          leftLeg: { dir: { upperDir: [0.08, -0.45, -0.89], lowerDir: [0.06, -0.45, -0.89], pole: [0, -1, 0] } },
          rightLeg: { dir: { upperDir: [-0.08, -0.45, -0.89], lowerDir: [-0.06, -0.45, -0.89], pole: [0, -1, 0] } },
          leftArm: { ik: { target: [0.16, 0.03, 0.35], pole: [0.3, 0.2, 0.8], handStyle: 'mat' } },
          rightArm: { ik: { target: [-0.16, 0.03, 0.35], pole: [-0.3, 0.2, 0.8], handStyle: 'mat' } },
        },
      },
    ],
  },

  // 21. Standing Forward Bend (Uttānāsana)
  uttanasana: {
    poseId: 'uttanasana',
    loop: false,
    keyframes: [
      { time: 0, pose: TADASANA_FRAME },
      {
        time: 2.4,
        pose: {
          groundMode: 'feet',
          hipsPosition: [0, 0.92, 0],
          hipsRotationDeg: [108, 0, 0],
          spineDeg: [32, 0, 0],
          neckDeg: [16, 0, 0],
          leftLeg: TADASANA_FRAME.leftLeg,
          rightLeg: TADASANA_FRAME.rightLeg,
          leftArm: {
            dir: { upperDir: [0.08, -0.99, 0.05], lowerDir: [0.05, -0.99, 0.08], pole: [0, 0, -1], handStyle: 'relaxed' },
          },
          rightArm: {
            dir: { upperDir: [-0.08, -0.99, 0.05], lowerDir: [-0.05, -0.99, 0.08], pole: [0, 0, -1], handStyle: 'relaxed' },
          },
        },
      },
    ],
  },

  // 22. Cat-Cow Stretch (Mārjārīāsana)
  marjariasana: {
    poseId: 'marjariasana',
    loop: true,
    keyframes: [
      // Neutral Tabletop
      {
        time: 0,
        pose: {
          groundMode: 'allFours',
          hipsPosition: [0, 0.56, -0.24],
          hipsRotationDeg: [88, 0, 0],
          spineDeg: [0, 0, 0],
          neckDeg: [-15, 0, 0],
          leftLeg: { dir: { upperDir: [0.06, -0.98, 0], lowerDir: [0.04, -0.08, -0.99], pole: [0, 0.5, 1] } },
          rightLeg: { dir: { upperDir: [-0.06, -0.98, 0], lowerDir: [-0.04, -0.08, -0.99], pole: [0, 0.5, 1] } },
          leftArm: { ik: { target: [0.16, 0.02, 0.34], pole: [0.1, 0.3, -0.9], endDir: [0, 0, 1], handStyle: 'mat' } },
          rightArm: { ik: { target: [-0.16, 0.02, 0.34], pole: [-0.1, 0.3, -0.9], endDir: [0, 0, 1], handStyle: 'mat' } },
        },
      },
      // Cow Pose (Bitilasana) — belly drops, chest/chin lift
      {
        time: 2.0,
        pose: {
          groundMode: 'allFours',
          hipsPosition: [0, 0.56, -0.24],
          hipsRotationDeg: [76, 0, 0],
          spineDeg: [-32, 0, 0],
          neckDeg: [-26, 0, 0],
          leftLeg: { dir: { upperDir: [0.06, -0.98, 0], lowerDir: [0.04, -0.08, -0.99], pole: [0, 0.5, 1] } },
          rightLeg: { dir: { upperDir: [-0.06, -0.98, 0], lowerDir: [-0.04, -0.08, -0.99], pole: [0, 0.5, 1] } },
          leftArm: { ik: { target: [0.16, 0.02, 0.34], pole: [0.1, 0.3, -0.9], endDir: [0, 0, 1], handStyle: 'mat' } },
          rightArm: { ik: { target: [-0.16, 0.02, 0.34], pole: [-0.1, 0.3, -0.9], endDir: [0, 0, 1], handStyle: 'mat' } },
        },
      },
      // Cat Pose (Marjariasana) — spine rounds up, chin tucks
      {
        time: 4.5,
        pose: {
          groundMode: 'allFours',
          hipsPosition: [0, 0.56, -0.24],
          hipsRotationDeg: [104, 0, 0],
          spineDeg: [36, 0, 0],
          neckDeg: [24, 0, 0],
          leftLeg: { dir: { upperDir: [0.06, -0.98, 0], lowerDir: [0.04, -0.08, -0.99], pole: [0, 0.5, 1] } },
          rightLeg: { dir: { upperDir: [-0.06, -0.98, 0], lowerDir: [-0.04, -0.08, -0.99], pole: [0, 0.5, 1] } },
          leftArm: { ik: { target: [0.16, 0.02, 0.34], pole: [0.1, 0.3, -0.9], endDir: [0, 0, 1], handStyle: 'mat' } },
          rightArm: { ik: { target: [-0.16, 0.02, 0.34], pole: [-0.1, 0.3, -0.9], endDir: [0, 0, 1], handStyle: 'mat' } },
        },
      },
      // Back to Neutral
      {
        time: 6.5,
        pose: {
          groundMode: 'allFours',
          hipsPosition: [0, 0.56, -0.24],
          hipsRotationDeg: [88, 0, 0],
          spineDeg: [0, 0, 0],
          neckDeg: [-15, 0, 0],
          leftLeg: { dir: { upperDir: [0.06, -0.98, 0], lowerDir: [0.04, -0.08, -0.99], pole: [0, 0.5, 1] } },
          rightLeg: { dir: { upperDir: [-0.06, -0.98, 0], lowerDir: [-0.04, -0.08, -0.99], pole: [0, 0.5, 1] } },
          leftArm: { ik: { target: [0.16, 0.02, 0.34], pole: [0.1, 0.3, -0.9], endDir: [0, 0, 1], handStyle: 'mat' } },
          rightArm: { ik: { target: [-0.16, 0.02, 0.34], pole: [-0.1, 0.3, -0.9], endDir: [0, 0, 1], handStyle: 'mat' } },
        },
      },
    ],
  },

  // 23. Corpse Pose (Śavāsana)
  shavasana: {
    poseId: 'shavasana',
    loop: false,
    keyframes: [
      {
        time: 0,
        pose: {
          groundMode: 'supine',
          hipsPosition: [0, 0.11, 0],
          hipsRotationDeg: [-90, 0, 0],
          spineDeg: [0, 0, 0],
          leftLeg: { dir: { upperDir: [0.14, -0.02, 0.99], lowerDir: [0.14, 0, 0.99], pole: [0.2, 1, 0] } },
          rightLeg: { dir: { upperDir: [-0.14, -0.02, 0.99], lowerDir: [-0.14, 0, 0.99], pole: [-0.2, 1, 0] } },
          leftArm: {
            dir: { upperDir: [0.35, -0.04, 0.93], lowerDir: [0.35, 0, 0.93], pole: [0, -1, 0], endNormal: [0, 1, 0], handStyle: 'relaxed' },
          },
          rightArm: {
            dir: { upperDir: [-0.35, -0.04, 0.93], lowerDir: [-0.35, 0, 0.93], pole: [0, -1, 0], endNormal: [0, 1, 0], handStyle: 'relaxed' },
          },
        },
      },
      {
        time: 3.0,
        pose: {
          groundMode: 'supine',
          hipsPosition: [0, 0.11, 0],
          hipsRotationDeg: [-90, 0, 0],
          spineDeg: [-2, 0, 0],
          leftLeg: { dir: { upperDir: [0.16, -0.02, 0.98], lowerDir: [0.16, 0, 0.98], pole: [0.25, 1, 0] } },
          rightLeg: { dir: { upperDir: [-0.16, -0.02, 0.98], lowerDir: [-0.16, 0, 0.98], pole: [-0.25, 1, 0] } },
          leftArm: {
            dir: { upperDir: [0.38, -0.04, 0.92], lowerDir: [0.38, 0, 0.92], pole: [0, -1, 0], endNormal: [0, 1, 0], handStyle: 'relaxed' },
          },
          rightArm: {
            dir: { upperDir: [-0.38, -0.04, 0.92], lowerDir: [-0.38, 0, 0.92], pole: [0, -1, 0], endNormal: [0, 1, 0], handStyle: 'relaxed' },
          },
        },
      },
    ],
  },

  // 24. Half Lord of the Fishes (Ardha Matsyendrāsana) — supports left & right side
  'ardha-matsyendrasana': {
    poseId: 'ardha-matsyendrasana',
    loop: false,
    supportsSideMirror: true,
    keyframes: [
      {
        time: 0,
        pose: {
          groundMode: 'seated',
          hipsPosition: [0, 0.12, 0],
          hipsRotationDeg: [0, 0, 0],
          spineDeg: [-4, 10, 0],
          leftLeg: {
            dir: { upperDir: [0.10, 0.72, 0.68], lowerDir: [0.05, -0.96, 0.25], pole: [0, 1, 0.5] },
          },
          rightLeg: {
            dir: { upperDir: [-0.55, -0.15, 0.82], lowerDir: [0.75, -0.10, 0.65], pole: [-0.5, 0.8, 0.3] },
          },
          leftArm: {
            ik: { target: [0.15, 0.04, -0.22], pole: [0.4, 0.2, -0.8], handStyle: 'mat' },
          },
          rightArm: {
            ik: { target: [0.08, 0.42, 0.24], pole: [-0.4, 0, 0.8], handStyle: 'open' },
          },
        },
      },
      {
        time: 2.5,
        pose: {
          groundMode: 'seated',
          hipsPosition: [0, 0.12, 0],
          hipsRotationDeg: [0, 0, 0],
          spineDeg: [-5, 42, 0],
          neckDeg: [0, 32, 0],
          leftLeg: {
            dir: { upperDir: [-0.08, 0.75, 0.65], lowerDir: [0.02, -0.96, 0.25], pole: [0, 1, 0.5] },
          },
          rightLeg: {
            dir: { upperDir: [-0.58, -0.14, 0.80], lowerDir: [0.78, -0.10, 0.60], pole: [-0.5, 0.8, 0.3] },
          },
          leftArm: {
            ik: { target: [0.10, 0.04, -0.25], pole: [0.35, 0.2, -0.8], handStyle: 'mat' },
          },
          rightArm: {
            ik: { target: [0.12, 0.40, 0.26], pole: [0.3, 0.1, 0.9], handStyle: 'open' },
          },
        },
      },
    ],
  },

  // 25. Sun Salutation (Sūrya Namaskāra) — 12-Step Continuous Vinyasa Flow
  'surya-namaskar': {
    poseId: 'surya-namaskar',
    loop: true,
    keyframes: [
      // 1. Pranamasana (Prayer Pose)
      { time: 0, pose: { ...TADASANA_FRAME, ...ANJALI_HEART_ARMS } },
      // 2. Hasta Uttanasana (Raised Arms Backbend)
      {
        time: 2.0,
        pose: {
          ...TADASANA_FRAME,
          ...OVERHEAD_PRAYER_ARMS,
          spineDeg: [-20, 0, 0],
          neckDeg: [-14, 0, 0],
        },
      },
      // 3. Padahastasana (Standing Forward Fold)
      {
        time: 4.0,
        pose: {
          groundMode: 'feet',
          hipsPosition: [0, 0.92, 0],
          hipsRotationDeg: [108, 0, 0],
          spineDeg: [32, 0, 0],
          neckDeg: [16, 0, 0],
          leftLeg: TADASANA_FRAME.leftLeg,
          rightLeg: TADASANA_FRAME.rightLeg,
          leftArm: { dir: { upperDir: [0.08, -0.99, 0.05], lowerDir: [0.05, -0.99, 0.08], pole: [0, 0, -1], handStyle: 'mat' } },
          rightArm: { dir: { upperDir: [-0.08, -0.99, 0.05], lowerDir: [-0.05, -0.99, 0.08], pole: [0, 0, -1], handStyle: 'mat' } },
        },
      },
      // 4. Ashwa Sanchalanasana (Equestrian Lunge)
      {
        time: 6.0,
        pose: {
          groundMode: 'feet',
          hipsPosition: [0, 0.50, 0],
          hipsRotationDeg: [12, 0, 0],
          spineDeg: [-16, 0, 0],
          neckDeg: [-12, 0, 0],
          leftLeg: { ik: { target: [0.12, 0.03, 0.42], pole: [0.1, 0.6, 0.8] } },
          rightLeg: { dir: { upperDir: [-0.06, -0.45, -0.89], lowerDir: [-0.04, -0.2, -0.98], pole: [0, 1, 0.2] } },
          leftArm: { ik: { target: [0.22, 0.03, 0.36], pole: [0.2, 0.4, -0.8], handStyle: 'mat' } },
          rightArm: { ik: { target: [-0.22, 0.03, 0.36], pole: [-0.2, 0.4, -0.8], handStyle: 'mat' } },
        },
      },
      // 5. Phalakasana (Plank Pose)
      {
        time: 8.0,
        pose: {
          groundMode: 'allFours',
          hipsPosition: [0, 0.34, -0.10],
          hipsRotationDeg: [74, 0, 0],
          spineDeg: [-2, 0, 0],
          neckDeg: [-15, 0, 0],
          leftLeg: { dir: { upperDir: [0.06, -0.25, -0.97], lowerDir: [0.05, -0.25, -0.97], pole: [0, 1, 0] } },
          rightLeg: { dir: { upperDir: [-0.06, -0.25, -0.97], lowerDir: [-0.05, -0.25, -0.97], pole: [0, 1, 0] } },
          leftArm: { ik: { target: [0.18, 0.02, 0.48], pole: [0.1, 0.2, -0.9], handStyle: 'mat' } },
          rightArm: { ik: { target: [-0.18, 0.02, 0.48], pole: [-0.1, 0.2, -0.9], handStyle: 'mat' } },
        },
      },
      // 6. Bhujangasana (Cobra Pose)
      {
        time: 10.5,
        pose: {
          groundMode: 'prone',
          hipsPosition: [0, 0.11, -0.12],
          hipsRotationDeg: [76, 0, 0],
          spineDeg: [-44, 0, 0],
          neckDeg: [-20, 0, 0],
          leftLeg: { dir: { upperDir: [0.04, -0.04, -1], lowerDir: [0.02, -0.02, -1], pole: [0, 1, 0] } },
          rightLeg: { dir: { upperDir: [-0.04, -0.04, -1], lowerDir: [-0.02, -0.02, -1], pole: [0, 1, 0] } },
          leftArm: { ik: { target: [0.18, 0.03, 0.26], pole: [0.22, 0.4, -0.85], handStyle: 'mat' } },
          rightArm: { ik: { target: [-0.18, 0.03, 0.26], pole: [-0.22, 0.4, -0.85], handStyle: 'mat' } },
        },
      },
      // 7. Adho Mukha Svanasana (Downward Dog)
      {
        time: 13.0,
        pose: {
          groundMode: 'allFours',
          hipsPosition: [0, 0.78, -0.12],
          hipsRotationDeg: [122, 0, 0],
          spineDeg: [8, 0, 0],
          neckDeg: [6, 0, 0],
          leftLeg: { ik: { target: [0.11, 0.02, -0.56], pole: [0.05, 0.5, 0.85] } },
          rightLeg: { ik: { target: [-0.11, 0.02, -0.56], pole: [-0.05, 0.5, 0.85] } },
          leftArm: { ik: { target: [0.17, 0.02, 0.60], pole: [0.1, 0.5, -0.85], handStyle: 'mat' } },
          rightArm: { ik: { target: [-0.17, 0.02, 0.60], pole: [-0.1, 0.5, -0.85], handStyle: 'mat' } },
        },
      },
      // 8. Ashwa Sanchalanasana (Right Lunge)
      {
        time: 15.5,
        pose: {
          groundMode: 'feet',
          hipsPosition: [0, 0.50, 0],
          hipsRotationDeg: [12, 0, 0],
          spineDeg: [-16, 0, 0],
          neckDeg: [-12, 0, 0],
          rightLeg: { ik: { target: [-0.12, 0.03, 0.42], pole: [-0.1, 0.6, 0.8] } },
          leftLeg: { dir: { upperDir: [0.06, -0.45, -0.89], lowerDir: [0.04, -0.2, -0.98], pole: [0, 1, 0.2] } },
          leftArm: { ik: { target: [0.22, 0.03, 0.36], pole: [0.2, 0.4, -0.8], handStyle: 'mat' } },
          rightArm: { ik: { target: [-0.22, 0.03, 0.36], pole: [-0.2, 0.4, -0.8], handStyle: 'mat' } },
        },
      },
      // 9. Padahastasana (Forward Bend)
      {
        time: 17.5,
        pose: {
          groundMode: 'feet',
          hipsPosition: [0, 0.92, 0],
          hipsRotationDeg: [108, 0, 0],
          spineDeg: [32, 0, 0],
          neckDeg: [16, 0, 0],
          leftLeg: TADASANA_FRAME.leftLeg,
          rightLeg: TADASANA_FRAME.rightLeg,
          leftArm: { dir: { upperDir: [0.08, -0.99, 0.05], lowerDir: [0.05, -0.99, 0.08], pole: [0, 0, -1], handStyle: 'mat' } },
          rightArm: { dir: { upperDir: [-0.08, -0.99, 0.05], lowerDir: [-0.05, -0.99, 0.08], pole: [0, 0, -1], handStyle: 'mat' } },
        },
      },
      // 10. Hasta Uttanasana (Raised Arms)
      {
        time: 19.5,
        pose: {
          ...TADASANA_FRAME,
          ...OVERHEAD_PRAYER_ARMS,
          spineDeg: [-20, 0, 0],
          neckDeg: [-14, 0, 0],
        },
      },
      // 11. Pranamasana (Return to Prayer)
      { time: 21.5, pose: { ...TADASANA_FRAME, ...ANJALI_HEART_ARMS } },
    ],
  },
};

export function getPoseAnimation(poseId: string): AnatomicalPoseAnimation | undefined {
  if (!poseId) return undefined;
  const cleanId = poseId.toLowerCase().trim();
  return (
    poseAnimations[cleanId] ||
    poseAnimations[cleanId.replace(/_/g, '-')] ||
    poseAnimations[cleanId.replace(/-/g, '_')]
  );
}

export function hasPoseAnimation(poseId: string): boolean {
  return Boolean(getPoseAnimation(poseId));
}

export function createPoseAnimationClip(
  poseId: string,
  instructor: LoadedHumanInstructor,
  mirrorSide: 'right' | 'left' = 'right'
): THREE.AnimationClip | null {
  const anim = getPoseAnimation(poseId);
  if (!anim) return null;
  return buildGLBAnimationClip(instructor, anim, mirrorSide);
}
