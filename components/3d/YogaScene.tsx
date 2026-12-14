/**
 * YogaLife 3D Engine - YogaScene
 * Realistic 3D Human Yoga Instructor rendering engine powered by Three.js,
 * GLTFLoader, Expo GL, PoseIKSolver, and studio lighting.
 *
 * Features:
 * - Photorealistic rigged human GLB instructor (65-bone skeletal hierarchy)
 * - Anatomically accurate per-asana animations + 2-Bone IK + mat grounding
 * - Left / Right side positioning toggle for unilateral poses
 * - Natural physiological breathing micro-motion
 * - Strict unavailable-animation guard (never displays an incorrect fallback pose)
 * - Front / Side / Back / Reset camera views + drag rotate + pinch/wheel zoom
 */

import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  useImperativeHandle,
  forwardRef,
} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
  StyleProp,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { ExpoWebGLRenderingContext, GLView } from 'expo-gl';
import { Renderer } from 'expo-three';
import * as THREE from 'three';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

import {
  loadRealisticInstructor,
  LoadedHumanInstructor,
} from './HumanInstructorGLB';
import {
  createPoseAnimationClip,
  getPoseAnimation,
  hasPoseAnimation,
} from '../../data/animations';
import { CameraControls, CameraViewMode } from './CameraControls';
import { Colors, Shadows } from '../../constants/theme';
import { useLanguageStore } from '../../stores/languageStore';
import { getPoseById } from '../../data/poses';

export interface YogaSceneProps {
  poseId: string;
  isPlaying: boolean;
  speed: number;
  side?: 'right' | 'left';
  onAnimationStep?: (step: number) => void;
  onLoadError?: (error: string) => void;
  onReady?: () => void;
  style?: StyleProp<ViewStyle>;
  showCameraControls?: boolean;
}

export interface YogaSceneRef {
  play: () => void;
  pause: () => void;
  setSpeed: (speed: number) => void;
  replay: () => void;
  resetCamera: () => void;
  setView: (view: CameraViewMode) => void;
  getCurrentStep: () => number;
}

export const YogaScene = forwardRef<YogaSceneRef, YogaSceneProps>(
  (
    {
      poseId,
      isPlaying,
      speed,
      side = 'right',
      onAnimationStep,
      onLoadError,
      onReady,
      style,
      showCameraControls = true,
    },
    ref
  ) => {
    const { t } = useLanguageStore();

    // Scene & Engine State
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [hasError, setHasError] = useState<boolean>(false);
    const [animationUnavailable, setAnimationUnavailable] = useState<boolean>(false);
    const [errorMessage, setErrorMessage] = useState<string>('');
    const [activeView, setActiveView] = useState<CameraViewMode>('front');

    // Three.js References
    const sceneRef = useRef<THREE.Scene | null>(null);
    const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
    const rendererRef = useRef<Renderer | null>(null);
    const glRef = useRef<ExpoWebGLRenderingContext | null>(null);
    const instructorRef = useRef<LoadedHumanInstructor | null>(null);
    const currentActionRef = useRef<THREE.AnimationAction | null>(null);

    // Lifecycle & Loop control refs
    const isMountedRef = useRef<boolean>(true);
    const frameIdRef = useRef<number | null>(null);
    const isPlayingRef = useRef<boolean>(isPlaying);
    const speedRef = useRef<number>(speed);
    const poseIdRef = useRef<string>(poseId);
    const sideRef = useRef<'right' | 'left'>(side);
    const currentStepRef = useRef<number>(1);
    const lastTimeRef = useRef<number>(Date.now());
    const breathPhaseRef = useRef<number>(0);

    // Spherical Camera Coordinates framed for full head-to-toe visibility with generous headroom
    const cameraSphericalRef = useRef({
      radius: 3.45,
      theta: 0, // 0 = front (+Z), Math.PI/2 = side (+X), Math.PI = back (-Z)
      phi: Math.PI / 2.28,
      target: new THREE.Vector3(0, 0.88, 0),
    });

    useEffect(() => {
      isPlayingRef.current = isPlaying;
      if (currentActionRef.current) {
        currentActionRef.current.paused = !isPlaying;
      }
    }, [isPlaying]);

    useEffect(() => {
      speedRef.current = speed;
      if (instructorRef.current?.mixer) {
        instructorRef.current.mixer.timeScale = speed;
      }
    }, [speed]);

    const updateCameraTransform = useCallback(() => {
      const camera = cameraRef.current;
      if (!camera) return;

      const { radius, theta, phi, target } = cameraSphericalRef.current;
      const x = target.x + radius * Math.sin(phi) * Math.sin(theta);
      const y = target.y + radius * Math.cos(phi);
      const z = target.z + radius * Math.sin(phi) * Math.cos(theta);

      camera.position.set(x, y, z);
      camera.lookAt(target.x, target.y, target.z);
    }, []);

    const switchPoseAnimation = useCallback(
      (newPoseId: string, newSide: 'right' | 'left', crossFade: boolean = true) => {
        const instructor = instructorRef.current;
        if (!instructor) return;

        if (!hasPoseAnimation(newPoseId)) {
          if (currentActionRef.current) {
            currentActionRef.current.stop();
            currentActionRef.current = null;
          }
          setAnimationUnavailable(true);
          return;
        }

        const clip = createPoseAnimationClip(newPoseId, instructor, newSide);
        if (!clip) {
          setAnimationUnavailable(true);
          return;
        }

        setAnimationUnavailable(false);

        const animDef = getPoseAnimation(newPoseId);
        const isLoop = animDef ? animDef.loop : false;

        const newAction = instructor.mixer.clipAction(clip);
        newAction.setLoop(isLoop ? THREE.LoopRepeat : THREE.LoopOnce, isLoop ? Infinity : 1);
        newAction.clampWhenFinished = !isLoop;

        if (crossFade && currentActionRef.current && currentActionRef.current !== newAction) {
          newAction.reset();
          newAction.crossFadeFrom(currentActionRef.current, 0.45, true);
          newAction.play();
        } else {
          if (currentActionRef.current) {
            currentActionRef.current.stop();
          }
          newAction.reset();
          newAction.play();
        }

        newAction.paused = !isPlayingRef.current;
        instructor.mixer.timeScale = speedRef.current;
        currentActionRef.current = newAction;
        currentStepRef.current = 1;
        onAnimationStep?.(1);
      },
      [onAnimationStep]
    );

    useEffect(() => {
      if (poseId !== poseIdRef.current || side !== sideRef.current) {
        poseIdRef.current = poseId;
        sideRef.current = side;
        switchPoseAnimation(poseId, side, true);
      }
    }, [poseId, side, switchPoseAnimation]);

    const handleRotate = useCallback(
      (deltaX: number, deltaY: number) => {
        const spherical = cameraSphericalRef.current;
        spherical.theta -= deltaX * 0.008;
        spherical.phi = Math.max(0.18, Math.min(Math.PI / 2 + 0.08, spherical.phi - deltaY * 0.008));
        updateCameraTransform();
      },
      [updateCameraTransform]
    );

    const handleZoom = useCallback(
      (scale: number) => {
        const spherical = cameraSphericalRef.current;
        spherical.radius = Math.max(1.45, Math.min(5.4, spherical.radius / scale));
        updateCameraTransform();
      },
      [updateCameraTransform]
    );

    const handleResetCamera = useCallback(() => {
      const spherical = cameraSphericalRef.current;
      spherical.radius = 3.45;
      spherical.theta = 0;
      spherical.phi = Math.PI / 2.28;
      setActiveView('front');
      updateCameraTransform();
    }, [updateCameraTransform]);

    const handleSetView = useCallback(
      (view: CameraViewMode) => {
        const spherical = cameraSphericalRef.current;
        setActiveView(view);

        if (view === 'front') {
          spherical.theta = 0;
          spherical.phi = Math.PI / 2.28;
        } else if (view === 'side') {
          spherical.theta = Math.PI / 2;
          spherical.phi = Math.PI / 2.28;
        } else if (view === 'back') {
          spherical.theta = Math.PI;
          spherical.phi = Math.PI / 2.28;
        }

        updateCameraTransform();
      },
      [updateCameraTransform]
    );

    useImperativeHandle(
      ref,
      () => ({
        play: () => {
          isPlayingRef.current = true;
          if (currentActionRef.current) {
            currentActionRef.current.paused = false;
          }
        },
        pause: () => {
          isPlayingRef.current = false;
          if (currentActionRef.current) {
            currentActionRef.current.paused = true;
          }
        },
        setSpeed: (newSpeed: number) => {
          speedRef.current = newSpeed;
          if (instructorRef.current?.mixer) {
            instructorRef.current.mixer.timeScale = newSpeed;
          }
        },
        replay: () => {
          if (currentActionRef.current) {
            currentActionRef.current.reset();
            currentActionRef.current.play();
            currentActionRef.current.paused = !isPlayingRef.current;
            currentStepRef.current = 1;
            onAnimationStep?.(1);
          }
        },
        resetCamera: handleResetCamera,
        setView: handleSetView,
        getCurrentStep: () => currentStepRef.current,
      }),
      [handleResetCamera, handleSetView, onAnimationStep]
    );

    const onContextCreate = useCallback(
      async (gl: ExpoWebGLRenderingContext) => {
        try {
          glRef.current = gl;

          // 1. WebGLRenderer with realistic filmic tone mapping & soft shadows
          const renderer = new Renderer({ gl });
          renderer.setSize(gl.drawingBufferWidth, gl.drawingBufferHeight);
          renderer.setClearColor(0xEFF6F0, 1.0);
          renderer.shadowMap.enabled = true;
          renderer.shadowMap.type = THREE.PCFSoftShadowMap;
          renderer.outputColorSpace = THREE.SRGBColorSpace;
          renderer.toneMapping = THREE.ACESFilmicToneMapping;
          renderer.toneMappingExposure = 1.06;
          rendererRef.current = renderer;

          // 2. Studio Scene
          const scene = new THREE.Scene();
          scene.background = new THREE.Color(0xEFF6F0);
          scene.fog = new THREE.FogExp2(0xEFF6F0, 0.04);
          sceneRef.current = scene;

          // 3. Head-to-Toe Perspective Camera
          const camera = new THREE.PerspectiveCamera(
            42,
            gl.drawingBufferWidth / Math.max(1, gl.drawingBufferHeight),
            0.1,
            100
          );
          cameraRef.current = camera;
          updateCameraTransform();

          // 4. Natural Daylight Yoga Studio Lighting
          const ambientLight = new THREE.AmbientLight(0xFFF6EB, 0.72);
          scene.add(ambientLight);

          const hemiLight = new THREE.HemisphereLight(0xFFFDF8, 0x9CB8A0, 0.65);
          hemiLight.position.set(0, 8, 0);
          scene.add(hemiLight);

          const keyLight = new THREE.DirectionalLight(0xFFF9F0, 1.15);
          keyLight.position.set(2.4, 4.6, 3.4);
          keyLight.castShadow = true;
          keyLight.shadow.mapSize.width = 2048;
          keyLight.shadow.mapSize.height = 2048;
          keyLight.shadow.camera.near = 0.5;
          keyLight.shadow.camera.far = 14;
          keyLight.shadow.camera.left = -2.2;
          keyLight.shadow.camera.right = 2.2;
          keyLight.shadow.camera.top = 2.6;
          keyLight.shadow.camera.bottom = -1.2;
          keyLight.shadow.bias = -0.0006;
          scene.add(keyLight);

          const fillLight = new THREE.DirectionalLight(0xE8F3EC, 0.45);
          fillLight.position.set(-2.6, 2.2, 2.0);
          scene.add(fillLight);

          const rimLight = new THREE.DirectionalLight(0xD8EBDD, 0.48);
          rimLight.position.set(-2.0, 3.2, -3.0);
          scene.add(rimLight);

          // 5. Studio Floor & Non-Slip Yoga Mat
          const floorGeo = new THREE.CircleGeometry(4.2, 48);
          const floorMat = new THREE.MeshStandardMaterial({
            color: 0xE7EFE8,
            roughness: 0.92,
            metalness: 0.0,
          });
          const studioFloor = new THREE.Mesh(floorGeo, floorMat);
          studioFloor.rotation.x = -Math.PI / 2;
          studioFloor.position.y = -0.002;
          studioFloor.receiveShadow = true;
          scene.add(studioFloor);

          const grid = new THREE.GridHelper(6, 12, 0xCBE0CE, 0xDCEADC);
          grid.position.y = -0.001;
          scene.add(grid);

          // Sage Green Yoga Mat (0.72m x 1.88m)
          const matGeometry = new THREE.BoxGeometry(0.72, 0.012, 1.88);
          const matMaterial = new THREE.MeshStandardMaterial({
            color: 0x5B8266,
            roughness: 0.78,
            metalness: 0.02,
          });
          const yogaMat = new THREE.Mesh(matGeometry, matMaterial);
          yogaMat.position.set(0, 0.004, 0);
          yogaMat.receiveShadow = true;
          scene.add(yogaMat);

          // Center Alignment Line on Mat
          const lineGeo = new THREE.PlaneGeometry(0.014, 1.68);
          const lineMat = new THREE.MeshBasicMaterial({
            color: 0x89AE94,
            side: THREE.DoubleSide,
          });
          const line = new THREE.Mesh(lineGeo, lineMat);
          line.rotation.x = -Math.PI / 2;
          line.position.set(0, 0.011, 0);
          scene.add(line);

          // 6. Load Realistic Rigged Human GLB Instructor
          const instructor = await loadRealisticInstructor();
          if (!isMountedRef.current) {
            instructor.dispose();
            return;
          }

          scene.add(instructor.group);
          instructorRef.current = instructor;

          // 7. Apply Initial Pose Animation
          switchPoseAnimation(poseIdRef.current, sideRef.current, false);

          setIsLoading(false);
          onReady?.();

          // Reusable objects for physiological breathing loop
          const breathEuler = new THREE.Euler();
          const breathQuat = new THREE.Quaternion();

          // 8. 60fps RequestAnimationFrame Render Loop
          lastTimeRef.current = Date.now();

          const renderLoop = () => {
            if (!isMountedRef.current) return;
            frameIdRef.current = requestAnimationFrame(renderLoop);

            const now = Date.now();
            const delta = Math.min((now - lastTimeRef.current) / 1000, 0.1);
            lastTimeRef.current = now;

            const activeInstructor = instructorRef.current;
            if (activeInstructor && isPlayingRef.current) {
              activeInstructor.mixer.update(delta * speedRef.current);

              // Subtle natural breathing motion on thoracic ribcage and shoulders
              breathPhaseRef.current += delta * 1.55;
              const breathWave = Math.sin(breathPhaseRef.current);

              const spine2 = activeInstructor.bones.Spine2;
              if (spine2) {
                breathEuler.set(-0.018 * breathWave, 0, 0);
                breathQuat.setFromEuler(breathEuler);
                spine2.quaternion.multiply(breathQuat);
              }

              const leftSh = activeInstructor.bones.LeftShoulder;
              const rightSh = activeInstructor.bones.RightShoulder;
              if (leftSh) {
                breathEuler.set(0, 0, 0.012 * breathWave);
                breathQuat.setFromEuler(breathEuler);
                leftSh.quaternion.multiply(breathQuat);
              }
              if (rightSh) {
                breathEuler.set(0, 0, -0.012 * breathWave);
                breathQuat.setFromEuler(breathEuler);
                rightSh.quaternion.multiply(breathQuat);
              }

              // Detect active step from animation timeline
              const action = currentActionRef.current;
              if (action && action.getClip()) {
                const clip = action.getClip();
                const animData = getPoseAnimation(poseIdRef.current);
                if (animData && animData.keyframes.length > 0) {
                  const clipTime = action.time % Math.max(0.01, clip.duration);
                  let stepIdx = 0;
                  for (let i = 0; i < animData.keyframes.length; i++) {
                    if (clipTime >= animData.keyframes[i].time) {
                      stepIdx = i;
                    }
                  }
                  const detectedStep = stepIdx + 1;
                  if (detectedStep !== currentStepRef.current) {
                    currentStepRef.current = detectedStep;
                    onAnimationStep?.(detectedStep);
                  }
                }
              }
            }

            if (rendererRef.current && sceneRef.current && cameraRef.current) {
              rendererRef.current.render(sceneRef.current, cameraRef.current);
              if (typeof gl.endFrameEXP === 'function') {
                gl.endFrameEXP();
              }
            }
          };

          frameIdRef.current = requestAnimationFrame(renderLoop);
        } catch (err: any) {
          console.error('[YogaScene] Realistic GLB Initialization Error:', err);
          if (isMountedRef.current) {
            setIsLoading(false);
            setHasError(true);
            setErrorMessage(err?.message || 'Failed to load 3D instructor model');
            onLoadError?.(err?.message || 'Failed to initialize 3D scene');
          }
        }
      },
      [onLoadError, onReady, switchPoseAnimation, updateCameraTransform, onAnimationStep]
    );

    useEffect(() => {
      isMountedRef.current = true;

      return () => {
        isMountedRef.current = false;

        if (frameIdRef.current !== null) {
          cancelAnimationFrame(frameIdRef.current);
          frameIdRef.current = null;
        }

        if (instructorRef.current) {
          instructorRef.current.dispose();
          instructorRef.current = null;
        }

        if (sceneRef.current) {
          sceneRef.current.traverse((object: any) => {
            if (object.geometry) object.geometry.dispose();
            if (object.material) {
              if (Array.isArray(object.material)) {
                object.material.forEach((mat: any) => mat.dispose());
              } else {
                object.material.dispose();
              }
            }
          });
          sceneRef.current = null;
        }

        if (rendererRef.current) {
          rendererRef.current.dispose();
          rendererRef.current = null;
        }

        currentActionRef.current = null;
      };
    }, []);

    if (hasError) {
      const poseData = getPoseById(poseId);

      return (
        <View style={[styles.container, styles.errorContainer, style]}>
          <View style={styles.errorCard}>
            <View style={styles.errorIconCircle}>
              <MaterialCommunityIcons
                name={(poseData?.icon as any) || 'yoga'}
                size={46}
                color={Colors.deepForest}
              />
            </View>

            <Text style={styles.errorTitle}>
              {poseData ? poseData.sanskritName : '3D Yoga View'}
            </Text>

            <Text style={styles.errorSubtitle}>
              {poseData ? `${poseData.englishName} • ${poseData.hindiName}` : ''}
            </Text>

            <Text style={styles.errorDesc}>
              {errorMessage ||
                t(
                  '3D rendering is currently unavailable on this device. You can still follow the guided photo, voice cues, and alignment instructions.',
                  'इस डिवाइस पर 3D दृश्य उपलब्ध नहीं है। आप अभी भी फोटो, निर्देशित आवाज और चरणों के साथ अभ्यास जारी रख सकते हैं।'
                )}
            </Text>

            <TouchableOpacity
              style={styles.retryBtn}
              onPress={() => {
                setHasError(false);
                setIsLoading(true);
              }}
              activeOpacity={0.8}
            >
              <Ionicons name="reload" size={16} color={Colors.cardBg} />
              <Text style={styles.retryBtnText}>
                {t('Retry 3D Scene', 'पुनः प्रयास करें')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    }

    return (
      <View style={[styles.container, style]}>
        <GLView style={styles.glView} onContextCreate={onContextCreate} />

        {isLoading && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color={Colors.deepForest} />
            <Text style={styles.loadingText}>
              {t('Loading 3D Yoga Instructor...', '3D योग प्रशिक्षक लोड हो रहा है...')}
            </Text>
          </View>
        )}

        {!isLoading && animationUnavailable && (
          <View style={styles.unavailableOverlay}>
            <View style={styles.unavailableCard}>
              <Ionicons name="alert-circle-outline" size={34} color={Colors.deepForest} />
              <Text style={styles.unavailableTitle}>
                {t('3D Animation Unavailable', '3D एनीमेशन उपलब्ध नहीं है')}
              </Text>
              <Text style={styles.unavailableSub}>
                {t(
                  'No verified anatomical 3D animation asset exists for this pose yet.',
                  'इस आसन के लिए अभी सटीक 3D एनीमेशन उपलब्ध नहीं है।'
                )}
              </Text>
            </View>
          </View>
        )}

        {!isLoading && !animationUnavailable && showCameraControls && (
          <CameraControls
            onRotate={handleRotate}
            onZoom={handleZoom}
            onResetCamera={handleResetCamera}
            onSetView={handleSetView}
            activeView={activeView}
          />
        )}
      </View>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EFF6F0',
    overflow: 'hidden',
    position: 'relative',
  },
  glView: {
    ...StyleSheet.absoluteFillObject,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(239, 246, 240, 0.90)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 20,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    fontWeight: '600',
    color: Colors.deepForest,
  },
  unavailableOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(239, 246, 240, 0.92)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    zIndex: 22,
  },
  unavailableCard: {
    backgroundColor: Colors.cardBg,
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    maxWidth: 310,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Shadows.sm,
  },
  unavailableTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.deepForest,
    marginTop: 8,
  },
  unavailableSub: {
    fontSize: 13,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
  },
  errorContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorCard: {
    backgroundColor: Colors.cardBg,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    maxWidth: 340,
    width: '100%',
    ...Shadows.md,
    borderWidth: 1,
    borderColor: 'rgba(143, 188, 143, 0.4)',
  },
  errorIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.softGreenBg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.sageGreen,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.deepForest,
    textAlign: 'center',
  },
  errorSubtitle: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textSecondary,
    marginTop: 4,
    marginBottom: 12,
    textAlign: 'center',
  },
  errorDesc: {
    fontSize: 13,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: 20,
  },
  retryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.deepForest,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  retryBtnText: {
    color: Colors.cardBg,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
});

export default YogaScene;
