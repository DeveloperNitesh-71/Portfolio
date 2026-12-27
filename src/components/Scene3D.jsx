import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Scene3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch (err) {
      console.warn('WebGL unavailable, falling back to CSS atmosphere.', err);
      return;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05080d, 0.048);

    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.set(0, 0, 12.5);

    const setSize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    setSize();

    // Lighting
    scene.add(new THREE.AmbientLight(0x9be7ff, 0.45));

    const keyLight = new THREE.PointLight(0x00e5ff, 38, 45);
    keyLight.position.set(7, 6, 8);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xff6b35, 32, 42);
    rimLight.position.set(-8, -4, 6);
    scene.add(rimLight);

    const limeLight = new THREE.PointLight(0xa8ff3e, 18, 35);
    limeLight.position.set(0, -8, 4);
    scene.add(limeLight);

    const world = new THREE.Group();
    scene.add(world);

    const coreGroup = new THREE.Group();
    world.add(coreGroup);

    // Custom iridescent Fresnel shader torus-knot
    const knotGeo = new THREE.TorusKnotGeometry(1.95, 0.56, 200, 32, 2, 3);
    const knotUniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uColorA: { value: new THREE.Color('#00e5ff') },
      uColorB: { value: new THREE.Color('#ff6b35') },
      uColorC: { value: new THREE.Color('#a8ff3e') },
    };

    const knotMat = new THREE.ShaderMaterial({
      uniforms: knotUniforms,
      transparent: true,
      opacity: 0.72,
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform vec2 uPointer;
        varying vec3 vNormal;
        varying vec3 vWorldPos;
        varying float vWave;

        void main() {
          vec3 pos = position;
          float wave = sin(pos.x * 2.1 + uTime * 1.1) * cos(pos.y * 2.1 - uTime * 0.85);
          pos += normal * wave * 0.065;
          vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vWorldPos = worldPosition.xyz;
          vWave = wave;
          gl_Position = projectionMatrix * viewMatrix * worldPosition;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        uniform vec3 uColorC;
        varying vec3 vNormal;
        varying vec3 vWorldPos;
        varying float vWave;

        void main() {
          vec3 viewDir = normalize(cameraPosition - vWorldPos);
          float fresnel = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 2.4);
          float mixAB = 0.5 + 0.5 * sin(vWorldPos.x * 0.7 + uTime * 0.6);
          float mixC = smoothstep(0.2, 0.9, fresnel) * (0.45 + 0.55 * sin(vWorldPos.y * 0.9 - uTime * 0.5));

          vec3 baseDark = vec3(0.02, 0.04, 0.07);
          vec3 glowColor = mix(uColorA, uColorB, mixAB);
          glowColor = mix(glowColor, uColorC, mixC * 0.42);

          vec3 col = mix(baseDark, glowColor, fresnel * 1.15 + 0.14 + vWave * 0.08);
          float alpha = clamp(0.24 + fresnel * 0.78, 0.24, 0.92);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    coreGroup.add(knotMesh);

    // Geodesic wireframe cage
    const cageGeo = new THREE.IcosahedronGeometry(3.45, 1);
    const cageEdges = new THREE.EdgesGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.18,
    });
    const cageMesh = new THREE.LineSegments(cageEdges, cageMat);
    coreGroup.add(cageMesh);

    // Cage vertex points
    const cagePointsMat = new THREE.PointsMaterial({
      color: 0x00e5ff,
      size: 0.09,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const cagePoints = new THREE.Points(cageGeo, cagePointsMat);
    coreGroup.add(cagePoints);

    // Orbital rings
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(4.4, 0.014, 16, 140),
      new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.34 })
    );
    ring1.rotation.x = Math.PI * 0.42;
    ring1.rotation.y = Math.PI * 0.14;
    coreGroup.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(5.15, 0.01, 16, 160),
      new THREE.MeshBasicMaterial({ color: 0xff6b35, transparent: true, opacity: 0.25 })
    );
    ring2.rotation.x = -Math.PI * 0.34;
    ring2.rotation.y = -Math.PI * 0.22;
    coreGroup.add(ring2);

    const ring3 = new THREE.Mesh(
      new THREE.TorusGeometry(3.9, 0.008, 12, 120),
      new THREE.MeshBasicMaterial({ color: 0xa8ff3e, transparent: true, opacity: 0.22 })
    );
    ring3.rotation.x = Math.PI * 0.52;
    ring3.rotation.z = Math.PI * 0.2;
    coreGroup.add(ring3);

    // Floating geometric satellites
    const satellites = [];
    const satGeos = [
      new THREE.OctahedronGeometry(0.28, 0),
      new THREE.TetrahedronGeometry(0.24, 0),
      new THREE.BoxGeometry(0.26, 0.26, 0.26),
    ];
    const satColors = [0x00e5ff, 0xff6b35, 0xa8ff3e];

    for (let i = 0; i < 16; i++) {
      const geo = satGeos[i % satGeos.length];
      const mat = new THREE.MeshStandardMaterial({
        color: satColors[i % satColors.length],
        emissive: satColors[i % satColors.length],
        emissiveIntensity: 0.35,
        metalness: 0.7,
        roughness: 0.22,
        wireframe: i % 2 === 0,
      });
      const mesh = new THREE.Mesh(geo, mat);
      const angle = (i / 16) * Math.PI * 2;
      const radius = 5.4 + (i % 4) * 1.45;
      mesh.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle * 1.7) * 3.8 + (Math.random() - 0.5) * 1.5,
        -1.5 + (Math.random() - 0.5) * 7
      );
      mesh.userData = {
        baseY: mesh.position.y,
        speed: 0.4 + Math.random() * 0.8,
        rotSpeed: 0.004 + Math.random() * 0.01,
        phase: Math.random() * Math.PI * 2,
      };
      world.add(mesh);
      satellites.push(mesh);
    }

    // Circular glow sprite for particles
    const spriteCanvas = document.createElement('canvas');
    spriteCanvas.width = 64;
    spriteCanvas.height = 64;
    const ctx = spriteCanvas.getContext('2d');
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.28, 'rgba(255,255,255,0.85)');
    grad.addColorStop(0.65, 'rgba(255,255,255,0.18)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    const particleSprite = new THREE.CanvasTexture(spriteCanvas);

    const particleCount = window.innerWidth < 768 ? 700 : 1450;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color('#00e5ff'),
      new THREE.Color('#7befff'),
      new THREE.Color('#ff6b35'),
      new THREE.Color('#a8ff3e'),
      new THREE.Color('#cde6f5'),
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 34;
      positions[i3 + 1] = (Math.random() - 0.5) * 30;
      positions[i3 + 2] = (Math.random() - 0.5) * 34 - 4;
      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.14,
      map: particleSprite,
      transparent: true,
      opacity: 0.72,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Subtle horizon grid
    const gridHelper = new THREE.GridHelper(48, 36, 0x00e5ff, 0x0e2130);
    gridHelper.position.y = -6.5;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.16;
    scene.add(gridHelper);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollProgress = 0;
    let targetScroll = 0;

    const updateScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = Math.min(1, Math.max(0, window.scrollY / max));
    };
    updateScroll();

    const onPointerMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', setSize);

    let isHidden = false;
    const onVisibility = () => {
      isHidden = document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibility);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (isHidden) return;

      const elapsed = clock.getElapsedTime();
      pointer.x += (pointer.tx - pointer.x) * 0.055;
      pointer.y += (pointer.ty - pointer.y) * 0.055;
      scrollProgress += (targetScroll - scrollProgress) * 0.06;

      knotUniforms.uTime.value = reducedMotion ? 0 : elapsed;
      knotUniforms.uPointer.value.set(pointer.x, pointer.y);

      const speedMult = reducedMotion ? 0.1 : 1;
      knotMesh.rotation.x = elapsed * 0.22 * speedMult + pointer.y * 0.35;
      knotMesh.rotation.y = elapsed * 0.32 * speedMult + pointer.x * 0.45;

      cageMesh.rotation.y = -elapsed * 0.14 * speedMult + pointer.x * 0.2;
      cageMesh.rotation.z = elapsed * 0.08 * speedMult;
      cagePoints.rotation.copy(cageMesh.rotation);

      ring1.rotation.z = elapsed * 0.26 * speedMult;
      ring2.rotation.z = -elapsed * 0.18 * speedMult;
      ring3.rotation.y = elapsed * 0.22 * speedMult;

      const isMobile = window.innerWidth < 900;
      const xShift = isMobile ? 0 : Math.sin(scrollProgress * Math.PI * 2.2) * 3.8;
      const yShift = -scrollProgress * 1.4;
      const scaleVal = isMobile
        ? 0.72 - scrollProgress * 0.18
        : 1.0 - scrollProgress * 0.22 + Math.sin(scrollProgress * Math.PI) * 0.12;

      coreGroup.position.x = xShift + pointer.x * 0.45;
      coreGroup.position.y = yShift + pointer.y * 0.35;
      coreGroup.position.z = -scrollProgress * 3.8;
      coreGroup.scale.setScalar(scaleVal);

      const fadeFactor = Math.max(0.32, 1 - scrollProgress * 0.55);
      knotMat.opacity = 0.72 * fadeFactor;
      cageMat.opacity = 0.18 * fadeFactor;
      ring1.material.opacity = 0.34 * fadeFactor;
      ring2.material.opacity = 0.25 * fadeFactor;
      ring3.material.opacity = 0.22 * fadeFactor;

      camera.position.x = pointer.x * 0.75;
      camera.position.y = pointer.y * 0.52;
      camera.position.z = 12.5 - scrollProgress * 1.6;
      camera.lookAt(0, yShift * 0.25, 0);

      for (let i = 0; i < satellites.length; i++) {
        const s = satellites[i];
        s.position.y =
          s.userData.baseY + Math.sin(elapsed * s.userData.speed + s.userData.phase) * 0.45;
        s.rotation.x += s.userData.rotSpeed * speedMult;
        s.rotation.y += s.userData.rotSpeed * 1.25 * speedMult;
      }

      particles.rotation.y = elapsed * 0.022 * speedMult + pointer.x * 0.08;
      particles.rotation.x = pointer.y * 0.06 + scrollProgress * 0.35;

      gridHelper.position.z = (elapsed * 0.8 * speedMult) % 1.333;
      gridHelper.material.opacity = Math.max(0.05, 0.16 - scrollProgress * 0.09);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', setSize);
      document.removeEventListener('visibilitychange', onVisibility);
      renderer.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      cageGeo.dispose();
      cageEdges.dispose();
      cageMat.dispose();
      cagePointsMat.dispose();
      ring1.geometry.dispose();
      ring1.material.dispose();
      ring2.geometry.dispose();
      ring2.material.dispose();
      ring3.geometry.dispose();
      ring3.material.dispose();
      satGeos.forEach((g) => g.dispose());
      satellites.forEach((s) => s.material.dispose());
      particleGeo.dispose();
      particleMat.dispose();
      particleSprite.dispose();
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} id="webgl-canvas" aria-hidden="true" />
      <div className="atmosphere-vignette" aria-hidden="true" />
      <div className="grain-overlay" aria-hidden="true" />
    </>
  );
}
