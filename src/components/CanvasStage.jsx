import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { HERO_MONITORS } from '../data/monitors';

export function CanvasStage({ activePage, detailOpen, theme, onNavigate, prefersReducedMotion }) {
  const canvasRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [caption, setCaption] = useState({ show: false, idx: '', ttl: '', desc: '' });
  const [cursorStyle, setCursorStyle] = useState('grab');

  const stateRef = useRef({ activePage, detailOpen });
  stateRef.current = { activePage, detailOpen };

  const onNavigateRef = useRef(onNavigate);
  onNavigateRef.current = onNavigate;

  const setTheme3DRef = useRef(null);
  const resize3DRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = prefersReducedMotion;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x07080b);
    scene.fog = new THREE.FogExp2(0x07080b, 0.045);

    const camera = new THREE.PerspectiveCamera(46, 1.6, 0.1, 60);
    camera.position.set(0, 1.95, 6.4);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(36, 36),
      new THREE.MeshStandardMaterial({ color: 0x101216, roughness: 0.34, metalness: 0.25 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const grid = new THREE.GridHelper(28, 36, 0x2a2f3a, 0x171a22);
    grid.position.y = 0.004;
    scene.add(grid);
    const gridLight = new THREE.GridHelper(28, 36, 0xb8b0a0, 0xd9d2c4);
    gridLight.position.y = 0.005;
    gridLight.visible = false;
    scene.add(gridLight);

    scene.add(new THREE.AmbientLight(0xdbeafe, 0.45));
    scene.add(new THREE.HemisphereLight(0x93c5fd, 0x1e1b18, 0.55));
    const keyLight = new THREE.DirectionalLight(0xfff1db, 2.2);
    keyLight.position.set(5, 8, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);

    const accentLight = new THREE.PointLight(0xff4d00, 5.5, 14, 1.8);
    accentLight.position.set(0, 2.6, 1.4);
    scene.add(accentLight);

    function makeCanvasTex(w, h, draw) {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const g = c.getContext('2d');
      draw(g, w, h);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      return { tex: t, ctx: g, canvas: c };
    }

    const neon = makeCanvasTex(1024, 256, (g, w, h) => {
      g.clearRect(0, 0, w, h);
    });

    function drawNeonSign(isLight) {
      const g = neon.ctx;
      const w = 1024;
      const h = 256;
      g.clearRect(0, 0, w, h);
      g.font = '700 156px "Plus Jakarta Sans", Arial, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.shadowColor = isLight ? 'rgba(15, 23, 42, 0.16)' : 'rgba(255, 255, 255, 0.75)';
      g.shadowBlur = isLight ? 14 : 28;
      g.fillStyle = isLight ? '#0f172a' : '#ffffff';
      g.fillText('Lumora', w / 2 - 24, h / 2);
      g.shadowColor = '#ff4d00';
      g.fillStyle = '#ff4d00';
      g.fillText('.', w / 2 + 275, h / 2);
      neon.tex.needsUpdate = true;
    }

    drawNeonSign(false);
    const neonMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 1.3),
      new THREE.MeshBasicMaterial({ map: neon.tex, transparent: true, toneMapped: false })
    );
    neonMesh.position.set(0, 3.25, -3.4);
    scene.add(neonMesh);

    const ticker = makeCanvasTex(1024, 64, (g, w, h) => {
      g.fillStyle = '#000';
      g.fillRect(0, 0, w, h);
    });
    const tickerMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(6.8, 0.34),
      new THREE.MeshBasicMaterial({ map: ticker.tex, color: 0xff4d00, toneMapped: false })
    );
    tickerMesh.position.set(0, 2.38, -3.35);
    scene.add(tickerMesh);

    let is3DLight = false;
    function drawTicker(t) {
      const g = ticker.ctx;
      const w = 1024;
      const h = 64;
      g.fillStyle = is3DLight ? '#e4ddd0' : '#050505';
      g.fillRect(0, 0, w, h);
      g.font = '600 28px "Geist Mono", monospace';
      g.textBaseline = 'middle';
      g.fillStyle = is3DLight ? '#0f172a' : '#ffffff';
      const msg = 'LUMORA   ///   HIRE TALENT · FIND JOBS · HOW IT WORKS · OUR CLIENTS   ///   HAZLET NJ   ///   ';
      const x = -((t * 75) % 1200);
      g.fillText(msg + msg, x, h / 2);
      ticker.tex.needsUpdate = true;
    }

    const monitors = [];
    const hitTargets = [];

    HERO_MONITORS.forEach((item, i) => {
      const g = new THREE.Group();
      const angle = (i - 1.5) * 0.42;
      const radius = 4.1;
      const x = Math.sin(angle) * radius;
      const z = Math.cos(angle) * radius - 4.15;
      const y = i % 2 === 0 ? 1.05 : 1.55;
      g.position.set(x, y, z);
      g.rotation.y = -angle * 0.85;
      scene.add(g);

      const stand = new THREE.Mesh(
        new THREE.CylinderGeometry(0.038, 0.048, y - 0.32, 12),
        new THREE.MeshStandardMaterial({ color: 0x1a1d24, roughness: 0.4, metalness: 0.7 })
      );
      stand.position.y = -(y - 0.32) / 2 - 0.42;
      stand.castShadow = true;
      g.add(stand);

      const body = new THREE.Mesh(
        new THREE.BoxGeometry(1.45, 0.88, 0.24),
        new THREE.MeshStandardMaterial({ color: 0x12141a, roughness: 0.5, metalness: 0.4 })
      );
      body.castShadow = true;
      body.receiveShadow = true;
      body.userData.monIdx = i;
      g.add(body);
      hitTargets.push(body);

      const scrCanvas = document.createElement('canvas');
      scrCanvas.width = 512;
      scrCanvas.height = 288;
      const scrCtx = scrCanvas.getContext('2d');
      const grad = scrCtx.createLinearGradient(0, 0, 512, 288);
      grad.addColorStop(0, item.bg);
      grad.addColorStop(1, item.deep);
      scrCtx.fillStyle = grad;
      scrCtx.fillRect(0, 0, 512, 288);
      scrCtx.fillStyle = 'rgba(255,255,255,0.85)';
      scrCtx.font = '600 26px "Cormorant Garamond", Georgia, serif';
      scrCtx.textAlign = 'center';
      scrCtx.fillText(item.name, 256, 152);

      const scrTex = new THREE.CanvasTexture(scrCanvas);
      scrTex.colorSpace = THREE.SRGBColorSpace;
      scrTex.minFilter = THREE.LinearFilter;
      scrTex.magFilter = THREE.LinearFilter;
      scrTex.generateMipmaps = false;

      const scrImg = new Image();
      scrImg.onload = () => {
        scrCtx.drawImage(scrImg, 0, 0, 512, 288);
        scrTex.needsUpdate = true;
      };
      scrImg.src = item.dataUrl || item.image;

      const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(1.32, 0.75),
        new THREE.MeshBasicMaterial({ map: scrTex, toneMapped: false })
      );
      screen.position.z = 0.13;
      screen.userData.monIdx = i;
      g.add(screen);
      hitTargets.push(screen);

      const rim = new THREE.Mesh(
        new THREE.BoxGeometry(1.32, 0.022, 0.02),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(item.accent) })
      );
      rim.position.set(0, -0.41, 0.122);
      g.add(rim);

      monitors.push({ group: g, baseY: y, phase: i * 0.9, item, rim });
    });

    const dustCount = 120;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 12;
      dustPos[i * 3 + 1] = Math.random() * 4.5 + 0.2;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustPts = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({ color: 0xf4efe6, size: 0.032, transparent: true, opacity: 0.45 })
    );
    scene.add(dustPts);

    setTheme3DRef.current = (nextTheme) => {
      is3DLight = nextTheme === 'light';
      const bgHex = is3DLight ? 0xf2eee6 : 0x07080b;
      scene.background.setHex(bgHex);
      scene.fog.color.setHex(bgHex);
      floor.material.color.setHex(is3DLight ? 0xebe5d9 : 0x101216);
      grid.visible = !is3DLight;
      gridLight.visible = is3DLight;
      dustPts.material.color.setHex(is3DLight ? 0x334155 : 0xf4efe6);
      drawNeonSign(is3DLight);
      drawTicker(performance.now() * 0.001);
      renderer.render(scene, camera);
    };

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-9, -9);
    let dragging = false;
    let moved = false;
    let lastX = 0;
    let lastY = 0;
    let targetYaw = 0;
    let targetPitch = 0.06;
    let curYaw = 0;
    let curPitch = 0.06;
    let hoveredIdx = -1;

    const onPointerDown = (e) => {
      dragging = true;
      moved = false;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        if (Math.hypot(dx, dy) > 4) moved = true;
        targetYaw = Math.max(-0.55, Math.min(0.55, targetYaw - dx * 0.0035));
        targetPitch = Math.max(-0.08, Math.min(0.35, targetPitch + dy * 0.0025));
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };

    const onPointerUp = () => {
      if (dragging && !moved && hoveredIdx >= 0 && HERO_MONITORS[hoveredIdx]) {
        if (HERO_MONITORS[hoveredIdx].name === 'Find Jobs') {
          onNavigateRef.current('careers');
        } else {
          const targetEl = document.querySelector(HERO_MONITORS[hoveredIdx].target);
          if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }
      dragging = false;
    };

    const resize = () => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };
    resize3DRef.current = resize;

    const onContextLost = (e) => e.preventDefault();
    const onContextRestored = () => resize();

    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('resize', resize);
    canvas.addEventListener('webglcontextlost', onContextLost, false);
    canvas.addEventListener('webglcontextrestored', onContextRestored, false);
    resize();

    const clock = new THREE.Clock();
    setLoaded(true);

    let rafId = 0;
    const targetVec = new THREE.Vector3();

    function animate() {
      rafId = requestAnimationFrame(animate);
      const st = stateRef.current;
      if (st.activePage !== 'home' || st.detailOpen) return;

      const t = clock.getElapsedTime();
      drawTicker(t);

      curYaw += (targetYaw + (dragging ? 0 : pointer.x * 0.08) - curYaw) * 0.06;
      curPitch += (targetPitch + (dragging ? 0 : pointer.y * 0.04) - curPitch) * 0.06;
      const dist = 6.2;
      camera.position.set(Math.sin(curYaw) * dist, 1.75 + curPitch * 2.2, Math.cos(curYaw) * dist - 0.8);
      camera.lookAt(0, 1.35, -1.6);

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      const nextHover = hits.length ? hits[0].object.userData.monIdx : -1;
      if (nextHover !== hoveredIdx) {
        hoveredIdx = nextHover;
        setCursorStyle(hoveredIdx >= 0 ? 'pointer' : dragging ? 'grabbing' : 'grab');
        if (hoveredIdx >= 0) {
          const item = HERO_MONITORS[hoveredIdx];
          setCaption({
            show: true,
            idx: `${String(hoveredIdx + 1).padStart(2, '0')} / 04`,
            ttl: item.name,
            desc: `${item.tagline} — Click monitor to jump`,
          });
          accentLight.color.set(item.accent);
        } else {
          setCaption({ show: false, idx: '', ttl: '', desc: '' });
          accentLight.color.set(0xff4d00);
        }
      }

      if (!reduced) {
        monitors.forEach((m, idx) => {
          const isHov = idx === hoveredIdx;
          m.group.position.y = m.baseY + Math.sin(t * 1.1 + m.phase) * 0.04 + (isHov ? 0.08 : 0);
          const targetScale = isHov ? 1.07 : 1;
          targetVec.set(targetScale, targetScale, targetScale);
          m.group.scale.lerp(targetVec, 0.12);
        });
        dustPts.rotation.y = t * 0.025;
      }

      renderer.render(scene, camera);
    }

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      renderer.dispose();
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (setTheme3DRef.current) setTheme3DRef.current(theme);
  }, [theme]);

  useEffect(() => {
    if (activePage === 'home' && !detailOpen && resize3DRef.current) {
      requestAnimationFrame(resize3DRef.current);
    }
  }, [activePage, detailOpen]);

  return (
    <div id="canvas-container" aria-label="Interactive 3D Lumora Studio">
      <canvas id="gl" ref={canvasRef} style={{ cursor: cursorStyle }} />
      <div id="loader" className={loaded ? 'done' : ''}>
        <span>initializing lumora 3d</span>
      </div>
      <div id="tvcap" className={caption.show ? 'show' : ''}>
        <span className="idx">{caption.idx}</span>
        <span className="ttl">{caption.ttl}</span>
        <span className="desc">{caption.desc}</span>
      </div>
      <div id="hint" className="show">
        Drag to orbit &middot; Click any monitor to jump &middot; Scroll down
      </div>
    </div>
  );
}
