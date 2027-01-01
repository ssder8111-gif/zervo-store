import React, { useState, useEffect, useRef, useMemo } from "react";
import * as THREE from "three";
import {
  ShoppingBag,
  Heart,
  Box,
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Check,
  Plus,
  Minus,
  Trash2,
  Sparkles,
  Ruler,
  Sun,
  ChevronRight,
} from "lucide-react";

/**
 * ZERVO Official Color Identity:
 * - Pure Black: #080808
 * - Dark Charcoal: #181818
 * - Graphite Grey: #292929
 * - Light Grey: #B8B8B8
 * - Burgundy: #641C32
 * - Off-White: #F1F0ED
 */

const CATEGORIES = [
  "All",
  "Oversized T-Shirts",
  "Baggy Jeans",
  "Wide-Leg Trousers",
  "Oversized Hoodies",
  "Luxury Streetwear",
  "Jackets",
  "Sneakers",
  "Accessories",
];

const COLOR_SWATCHES = [
  { id: "pure-black", name: "Obsidian Black", hex: "#080808", threeHex: 0x0c0c0c },
  { id: "graphite", name: "Graphite Slate", hex: "#292929", threeHex: 0x3b3b3b },
  { id: "burgundy", name: "Oxblood Burgundy", hex: "#641C32", threeHex: 0x641c32 },
  { id: "off-white", name: "Atelier Chalk", hex: "#F1F0ED", threeHex: 0xe6e4df },
  { id: "light-grey", name: "Silvered Mist", hex: "#B8B8B8", threeHex: 0xb8b8b8 },
];

const CATEGORY_EDITORIALS = {
  "Oversized T-Shirts": {
    eyebrow: "Chapter 01 • Heavyweight Jersey",
    title: "Oversized T-Shirts",
    copy: "420 GSM combed cotton with dropped shoulder seams, raw collar rib, and architectural drape.",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1400&q=80",
  },
  "Baggy Jeans": {
    eyebrow: "Chapter 02 • Raw Selvedge",
    title: "Baggy Jeans",
    copy: "Wide-leg Japanese denim washed in graphite baths with articulated knee darts and floor-grazing hem.",
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1400&q=80",
  },
  "Wide-Leg Trousers": {
    eyebrow: "Chapter 03 • Tailored Volume",
    title: "Wide-Leg Trousers",
    copy: "Double-pleated virgin wool trousers engineered for fluid stride and sharp vertical tension.",
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1400&q=80",
  },
  "Oversized Hoodies": {
    eyebrow: "Chapter 04 • Loopback Fleece",
    title: "Oversized Hoodies",
    copy: "Double-lined sculptural hoods, pigment-dyed charcoal fleece, and reinforced kangaroo pockets.",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1400&q=80",
  },
  "Luxury Streetwear": {
    eyebrow: "Chapter 05 • Runway Uniforms",
    title: "Luxury Streetwear",
    copy: "Monolithic sets balancing utilitarian hardware, tonal embroidery, and burgundy interior piping.",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=80",
  },
  Jackets: {
    eyebrow: "Chapter 06 • Outerwear",
    title: "Jackets",
    copy: "Structured bomber and trench silhouettes in weather-sealed technical gabardine and calfskin.",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1400&q=80",
  },
  Sneakers: {
    eyebrow: "Chapter 07 • Footwear",
    title: "Sneakers",
    copy: "Exaggerated Vibram-inspired lug soles paired with brushed nubuck and full-grain leather uppers.",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1400&q=80",
  },
  Accessories: {
    eyebrow: "Chapter 08 • Objects & Hardware",
    title: "Accessories",
    copy: "Brushed palladium eyewear, structured crossbody totes, and heavyweight woven scarves.",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1400&q=80",
  },
};

const PRODUCTS = [
  {
    id: "zv-tee-01",
    name: "Monolith Boxy Heavy Tee",
    category: "Oversized T-Shirts",
    subtitle: "420 GSM Dropped-Shoulder Jersey",
    price: 340,
    brand: "ZERVO Atelier",
    showroom: "Milan Flagship • Via Solferino",
    defaultColor: "pure-black",
    silhouette: "tee",
    sizes: ["XS", "S", "M", "L", "XL"],
    fabric: "100% Organic Combed Cotton (420 GSM), enzyme garment wash",
    care: "Cold gentle wash inside out; dry flat to preserve boxy architecture.",
    details:
      "Cut with an exaggerated chest span and cropped torso proportion. Features double-needle coverstitching and a woven burgundy ZERVO neck label.",
    images: {
      front:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=85",
      back:
        "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=1200&q=85",
      side:
        "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1200&q=85",
      macro:
        "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1200&q=85",
    },
  },
  {
    id: "zv-jeans-02",
    name: "Canyon Baggy Selvedge Jean",
    category: "Baggy Jeans",
    subtitle: "14oz Japanese Raw Denim",
    price: 690,
    brand: "ZERVO Denim Lab",
    showroom: "Tokyo Aoyama Showroom",
    defaultColor: "graphite",
    silhouette: "trouser",
    sizes: ["28", "30", "32", "34", "36"],
    fabric: "100% Okayama Selvedge Cotton, antique gunmetal hardware",
    care: "Spot clean or dry clean; avoid frequent laundering for natural crease memory.",
    details:
      "Generous thigh volume with articulated darting behind the knee and stacked hem break designed to pool over sculptural footwear.",
    images: {
      front:
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1200&q=85",
      back:
        "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1200&q=85",
      side:
        "https://images.unsplash.com/photo-1475178626620-a4d074967452?auto=format&fit=crop&w=1200&q=85",
      macro:
        "https://images.unsplash.com/photo-1582552938357-32b906df40cb?auto=format&fit=crop&w=1200&q=85",
    },
  },
  {
    id: "zv-trouser-03",
    name: "Architectural Pleated Wide Trouser",
    category: "Wide-Leg Trousers",
    subtitle: "Double-Pleat Virgin Wool",
    price: 780,
    brand: "ZERVO Tailoring",
    showroom: "Paris Le Marais Salon",
    defaultColor: "pure-black",
    silhouette: "trouser",
    sizes: ["XS", "S", "M", "L", "XL"],
    fabric: "98% Virgin Wool, 2% Elastane; Bemberg cupro half-lining",
    care: "Professional dry clean only; steam vertically.",
    details:
      "Fluid wide-leg tailoring with deep inverted pleats, extended tab closure, and concealed burgundy interior binding.",
    images: {
      front:
        "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=85",
      back:
        "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=1200&q=85",
      side:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1200&q=85",
      macro:
        "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1200&q=85",
    },
  },
  {
    id: "zv-hoodie-04",
    name: "Nocturne Sculpted Hoodie",
    category: "Oversized Hoodies",
    subtitle: "580 GSM Double-Faced Fleece",
    price: 560,
    brand: "ZERVO Atelier",
    showroom: "New York SoHo Loft",
    defaultColor: "burgundy",
    silhouette: "hoodie",
    sizes: ["XS", "S", "M", "L", "XL"],
    fabric: "100% Heavyweight Loopback Cotton, zero-drawstring clean placket",
    care: "Cold machine wash in mesh bag; reshape hood while damp.",
    details:
      "Engineered with a self-standing double-layer hood, dropped batwing sleeves, and high-density tonal rib cuffs.",
    images: {
      front:
        "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1200&q=85",
      back:
        "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=1200&q=85",
      side:
        "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1200&q=85",
      macro:
        "https://images.unsplash.com/photo-1564557247839-4649d001e7db?auto=format&fit=crop&w=1200&q=85",
    },
  },
  {
    id: "zv-street-05",
    name: "Vanguard Track Ensemble",
    category: "Luxury Streetwear",
    subtitle: "Technical Ripstop & Satin Piping",
    price: 920,
    brand: "ZERVO Division",
    showroom: "London Mount Street",
    defaultColor: "graphite",
    silhouette: "jacket",
    sizes: ["S", "M", "L", "XL"],
    fabric: "Recycled Technical Nylon Ripstop, matte Riri two-way zips",
    care: "Wipe with damp cloth or gentle cold cycle.",
    details:
      "Runway-proportioned streetwear shell finished with subtle burgundy piping along the raglan seam.",
    images: {
      front:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85",
      back:
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85",
      side:
        "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85",
      macro:
        "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85",
    },
  },
  {
    id: "zv-jacket-06",
    name: "Citadel Cropped Bomber Jacket",
    category: "Jackets",
    subtitle: "Full-Grain Calfskin & Gabardine",
    price: 1850,
    brand: "ZERVO Outerwear",
    showroom: "Milan Flagship • Via Solferino",
    defaultColor: "pure-black",
    silhouette: "jacket",
    sizes: ["S", "M", "L", "XL"],
    fabric: "Italian Calfskin Trim, water-repellent twill body, quilted satin lining",
    care: "Specialist leather & outerwear care only.",
    details:
      "Broad-shouldered cropped outerwear with storm flap, utility sleeve pocket, and engraved burgundy snap hardware.",
    images: {
      front:
        "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1200&q=85",
      back:
        "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=85",
      side:
        "https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1200&q=85",
      macro:
        "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=1200&q=85",
    },
  },
  {
    id: "zv-shoe-07",
    name: "Kuro Monolith Runner 01",
    category: "Sneakers",
    subtitle: "Sculpted Lug Sole & Nubuck",
    price: 740,
    brand: "ZERVO Footwear",
    showroom: "Paris Le Marais Salon",
    defaultColor: "off-white",
    silhouette: "shoe",
    sizes: ["40", "41", "42", "43", "44", "45"],
    fabric: "Brushed Nubuck, ballistic mesh, dual-density EVA + rubber outsole",
    care: "Brush dry nubuck; avoid immersion.",
    details:
      "Architectural footwear combining an elongated toe box with a segmented traction sole and burgundy heel pull.",
    images: {
      front:
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=85",
      back:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=85",
      side:
        "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=1200&q=85",
      macro:
        "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1200&q=85",
    },
  },
  {
    id: "zv-acc-08",
    name: "Sovereign Structured Tote",
    category: "Accessories",
    subtitle: "Grained Calfskin & Palladium",
    price: 1120,
    brand: "ZERVO Maroquinerie",
    showroom: "New York SoHo Loft",
    defaultColor: "burgundy",
    silhouette: "accessory",
    sizes: ["OS"],
    fabric: "100% Grained Calfskin, suede interior, detachable shoulder strap",
    care: "Store stuffed with acid-free tissue inside dust bag.",
    details:
      "Oversized architectural carryall sized for studio portfolios, laptops, and travel essentials.",
    images: {
      front:
        "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=85",
      back:
        "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1200&q=85",
      side:
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=85",
      macro:
        "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=1200&q=85",
    },
  },
];

const SIZE_GUIDE_ROWS = [
  { size: "XS", chest: "124 cm", shoulder: "58 cm", length: "71 cm", eu: "44–46" },
  { size: "S", chest: "130 cm", shoulder: "60 cm", length: "73 cm", eu: "46–48" },
  { size: "M", chest: "136 cm", shoulder: "62 cm", length: "75 cm", eu: "48–50" },
  { size: "L", chest: "142 cm", shoulder: "64 cm", length: "77 cm", eu: "50–52" },
  { size: "XL", chest: "148 cm", shoulder: "66 cm", length: "79 cm", eu: "52–54" },
];

function createFabricTexture(colorHex = "#292929") {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = colorHex;
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = "rgba(241, 240, 237, 0.08)";
  ctx.lineWidth = 1;
  for (let i = -256; i < 512; i += 4) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 256, 256);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(8, 8, 8, 0.22)";
  for (let y = 0; y < 256; y += 6) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(6, 6);
  return texture;
}

function buildGarmentMesh(silhouette, material) {
  const group = new THREE.Group();

  const accentMat = new THREE.MeshStandardMaterial({
    color: 0x641c32,
    roughness: 0.45,
    metalness: 0.25,
  });

  if (silhouette === "shoe") {
    const sole = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.26, 2.35),
      new THREE.MeshStandardMaterial({ color: 0x181818, roughness: 0.85 })
    );
    sole.position.set(0, -0.45, 0.1);
    sole.castShadow = true;
    group.add(sole);

    const upper = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.56, 1.85, 24),
      material
    );
    upper.rotation.x = Math.PI / 2;
    upper.scale.set(1.05, 1, 0.65);
    upper.position.set(0, -0.1, 0.15);
    upper.castShadow = true;
    group.add(upper);

    const heel = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 0.55, 0.42),
      accentMat
    );
    heel.position.set(0, -0.05, -0.78);
    group.add(heel);

    return group;
  }

  if (silhouette === "accessory") {
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 1.45, 0.68),
      material
    );
    body.position.set(0, -0.1, 0);
    body.castShadow = true;
    group.add(body);

    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(1.78, 0.08, 0.71),
      accentMat
    );
    trim.position.set(0, 0.48, 0);
    group.add(trim);

    const handleGeo = new THREE.TorusGeometry(0.42, 0.055, 14, 32, Math.PI);
    const leftHandle = new THREE.Mesh(handleGeo, accentMat);
    leftHandle.position.set(-0.42, 0.62, 0);
    const rightHandle = new THREE.Mesh(handleGeo, accentMat);
    rightHandle.position.set(0.42, 0.62, 0);
    group.add(leftHandle, rightHandle);

    return group;
  }

  if (silhouette === "trouser") {
    const waist = new THREE.Mesh(
      new THREE.CylinderGeometry(0.76, 0.78, 0.24, 32),
      accentMat
    );
    waist.position.set(0, 1.05, 0);
    group.add(waist);

    const legGeo = new THREE.CylinderGeometry(0.36, 0.52, 2.05, 28);
    const leftLeg = new THREE.Mesh(legGeo, material);
    leftLeg.position.set(-0.38, 0.02, 0);
    leftLeg.castShadow = true;

    const rightLeg = new THREE.Mesh(legGeo, material);
    rightLeg.position.set(0.38, 0.02, 0);
    rightLeg.castShadow = true;

    group.add(leftLeg, rightLeg);
    return group;
  }

  const torsoHeight = silhouette === "jacket" ? 1.55 : 1.78;
  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(0.72, 0.92, torsoHeight, 36, 12, false),
    material
  );
  torso.position.set(0, 0.12, 0);
  torso.castShadow = true;
  torso.receiveShadow = true;
  group.add(torso);

  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.42, 0.075, 16, 36),
    accentMat
  );
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, torsoHeight * 0.5 + 0.08, 0.04);
  group.add(collar);

  if (silhouette === "hoodie") {
    const hood = new THREE.Mesh(
      new THREE.SphereGeometry(0.54, 28, 24, 0, Math.PI * 2, 0, Math.PI * 0.65),
      material
    );
    hood.position.set(0, torsoHeight * 0.5 + 0.25, -0.18);
    hood.castShadow = true;
    group.add(hood);
  }

  const sleeveLength = silhouette === "jacket" ? 1.35 : 1.05;
  const sleeveGeo = new THREE.CylinderGeometry(0.28, 0.23, sleeveLength, 24);

  const leftSleeve = new THREE.Mesh(sleeveGeo, material);
  leftSleeve.position.set(-1.12, 0.36, 0);
  leftSleeve.rotation.z = -1.18;
  leftSleeve.castShadow = true;

  const rightSleeve = new THREE.Mesh(sleeveGeo, material);
  rightSleeve.position.set(1.12, 0.36, 0);
  rightSleeve.rotation.z = 1.18;
  rightSleeve.castShadow = true;

  group.add(leftSleeve, rightSleeve);

  return group;
}

function Garment3DViewer({ product, colorId, onColorChange, compact = false }) {
  const mountRef = useRef(null);
  const sceneObjectsRef = useRef(null);

  const [viewMode, setViewMode] = useState("3d");
  const [autoRotate, setAutoRotate] = useState(true);
  const [cameraPreset, setCameraPreset] = useState("front");
  const [lightingRig, setLightingRig] = useState("studio");
  const [zoom, setZoom] = useState(1);
  const [sequenceAngle, setSequenceAngle] = useState(0);

  const activeSwatch = useMemo(
    () => COLOR_SWATCHES.find((c) => c.id === colorId) || COLOR_SWATCHES[0],
    [colorId]
  );

  const sequenceAngles = useMemo(
    () => [
      { label: "Front 0°", deg: 0, img: product.images.front },
      { label: "Right 90°", deg: 90, img: product.images.side },
      { label: "Reverse 180°", deg: 180, img: product.images.back },
      { label: "Detail 270°", deg: 270, img: product.images.macro },
    ],
    [product]
  );

  useEffect(() => {
    if (viewMode !== "3d") return;
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x080808);
    scene.fog = new THREE.FogExp2(0x080808, 0.045);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.55, 5.4);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const plinthGeo = new THREE.CylinderGeometry(1.55, 1.68, 0.18, 64);
    const plinthMat = new THREE.MeshStandardMaterial({
      color: 0x181818,
      roughness: 0.35,
      metalness: 0.65,
    });
    const plinth = new THREE.Mesh(plinthGeo, plinthMat);
    plinth.position.y = -1.45;
    plinth.receiveShadow = true;
    scene.add(plinth);

    const ringGeo = new THREE.TorusGeometry(1.56, 0.018, 12, 72);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x641c32 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -1.35;
    scene.add(ring);

    const fabricTex = createFabricTexture("#292929");
    const garmentMat = new THREE.MeshStandardMaterial({
      color: activeSwatch.threeHex,
      map: fabricTex,
      bumpMap: fabricTex,
      bumpScale: 0.025,
      roughness: 0.78,
      metalness: 0.08,
    });

    const garmentGroup = buildGarmentMesh(product.silhouette, garmentMat);
    scene.add(garmentGroup);

    const ambient = new THREE.AmbientLight(0xf1f0ed, 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf1f0ed, 2.1);
    keyLight.position.set(3.5, 5, 4.5);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xb8b8b8, 1.25);
    rimLight.position.set(-4, 3, -3.5);
    scene.add(rimLight);

    const accentLight = new THREE.PointLight(0x641c32, 3.2, 12);
    accentLight.position.set(0, -0.6, 2.6);
    scene.add(accentLight);

    sceneObjectsRef.current = {
      scene,
      camera,
      renderer,
      garmentGroup,
      garmentMat,
      keyLight,
      rimLight,
      accentLight,
      targetRotY: 0,
      targetZoom: 5.4,
      autoRotate,
    };

    let isDragging = false;
    let prevX = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      sceneObjectsRef.current.autoRotate = false;
      setAutoRotate(false);
    };

    const onPointerMove = (e) => {
      if (!isDragging || !sceneObjectsRef.current) return;
      const dx = e.clientX - prevX;
      prevX = e.clientX;
      sceneObjectsRef.current.targetRotY += dx * 0.012;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onWheel = (e) => {
      e.preventDefault();
      if (!sceneObjectsRef.current) return;
      const next = THREE.MathUtils.clamp(
        sceneObjectsRef.current.targetZoom + e.deltaY * 0.004,
        3.2,
        7.8
      );
      sceneObjectsRef.current.targetZoom = next;
      setZoom(Number((5.4 / next).toFixed(2)));
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    dom.addEventListener("wheel", onWheel, { passive: false });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let frameId;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const refs = sceneObjectsRef.current;
      if (!refs) return;

      if (refs.autoRotate) {
        refs.targetRotY += 0.006;
      }

      refs.garmentGroup.rotation.y +=
        (refs.targetRotY - refs.garmentGroup.rotation.y) * 0.08;
      refs.garmentGroup.position.y = Math.sin(t * 1.4) * 0.04;

      refs.camera.position.z +=
        (refs.targetZoom - refs.camera.position.z) * 0.08;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      dom.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, [product.id, product.silhouette, viewMode]);

  useEffect(() => {
    if (sceneObjectsRef.current) {
      sceneObjectsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  useEffect(() => {
    if (sceneObjectsRef.current?.garmentMat) {
      sceneObjectsRef.current.garmentMat.color.setHex(activeSwatch.threeHex);
    }
  }, [activeSwatch]);

  useEffect(() => {
    if (sceneObjectsRef.current) {
      sceneObjectsRef.current.targetZoom = THREE.MathUtils.clamp(
        5.4 / zoom,
        3.2,
        7.8
      );
    }
  }, [zoom]);

  useEffect(() => {
    if (!sceneObjectsRef.current) return;
    const angles = { front: 0, side: Math.PI / 2, back: Math.PI };
    sceneObjectsRef.current.autoRotate = false;
    setAutoRotate(false);
    sceneObjectsRef.current.targetRotY = angles[cameraPreset] ?? 0;
  }, [cameraPreset]);

  useEffect(() => {
    const refs = sceneObjectsRef.current;
    if (!refs) return;
    if (lightingRig === "studio") {
      refs.keyLight.color.setHex(0xf1f0ed);
      refs.keyLight.intensity = 2.1;
      refs.accentLight.intensity = 3.2;
    } else if (lightingRig === "rim") {
      refs.keyLight.color.setHex(0xb8b8b8);
      refs.keyLight.intensity = 1.2;
      refs.rimLight.intensity = 2.5;
      refs.accentLight.intensity = 0.8;
    } else {
      refs.keyLight.color.setHex(0xf1f0ed);
      refs.keyLight.intensity = 1.5;
      refs.accentLight.color.setHex(0x641c32);
      refs.accentLight.intensity = 5.5;
    }
  }, [lightingRig]);

  return (
    <div className="flex flex-col gap-4 bg-[#181818] border border-[#292929] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#292929] pb-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode("3d")}
            className={`px-3 py-1.5 text-[11px] tracking-[0.2em] uppercase transition ${
              viewMode === "3d"
                ? "bg-[#641C32] text-[#F1F0ED]"
                : "bg-[#080808] text-[#B8B8B8] hover:text-[#F1F0ED]"
            }`}
          >
            WebGL 3D
          </button>
          <button
            type="button"
            onClick={() => setViewMode("sequence")}
            className={`px-3 py-1.5 text-[11px] tracking-[0.2em] uppercase transition ${
              viewMode === "sequence"
                ? "bg-[#641C32] text-[#F1F0ED]"
                : "bg-[#080808] text-[#B8B8B8] hover:text-[#F1F0ED]"
            }`}
          >
            360° Editorial Sequence
          </button>
        </div>

        <div className="flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#B8B8B8]">
          <span className="inline-block h-2 w-2 rounded-full bg-[#641C32]" />
          <span>{activeSwatch.name}</span>
        </div>
      </div>

      {viewMode === "3d" ? (
        <div className="relative w-full overflow-hidden bg-[#080808]">
          <div
            ref={mountRef}
            className={`w-full cursor-grab active:cursor-grabbing ${
              compact ? "h-[310px]" : "h-[430px] sm:h-[500px]"
            }`}
          />
          <div className="pointer-events-none absolute top-3 left-3 bg-[#080808]/80 backdrop-blur border border-[#292929] px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase text-[#B8B8B8]">
            Drag 360° • Scroll to Zoom
          </div>
          <button
            type="button"
            onClick={() => setAutoRotate((prev) => !prev)}
            className={`absolute top-3 right-3 flex items-center gap-1.5 border px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase transition ${
              autoRotate
                ? "border-[#641C32] bg-[#641C32]/25 text-[#F1F0ED]"
                : "border-[#292929] bg-[#080808]/80 text-[#B8B8B8]"
            }`}
          >
            <RotateCcw className="w-3 h-3" />
            {autoRotate ? "Turntable On" : "Turntable Off"}
          </button>
        </div>
      ) : (
        <div className="relative flex flex-col items-center bg-[#080808] p-4">
          <div className="relative w-full max-w-md aspect-[3/4] overflow-hidden border border-[#292929]">
            <img
              src={sequenceAngles[sequenceAngle].img}
              alt={`${product.name} ${sequenceAngles[sequenceAngle].label}`}
              className="w-full h-full object-cover transition-all duration-500"
            />
            <div className="absolute bottom-3 left-3 bg-[#080808]/85 px-3 py-1 text-[10px] tracking-[0.22em] uppercase text-[#F1F0ED]">
              {sequenceAngles[sequenceAngle].label}
            </div>
          </div>
          <div className="w-full max-w-md mt-4">
            <input
              type="range"
              min={0}
              max={3}
              step={1}
              value={sequenceAngle}
              onChange={(e) => setSequenceAngle(Number(e.target.value))}
              aria-label="360 degree sequence angle"
              className="w-full accent-[#641C32] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] tracking-[0.18em] uppercase text-[#B8B8B8] mt-1">
              {sequenceAngles.map((item, idx) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setSequenceAngle(idx)}
                  className={
                    sequenceAngle === idx ? "text-[#F1F0ED]" : "text-[#B8B8B8]/60"
                  }
                >
                  {item.deg}°
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
        <div className="bg-[#080808] border border-[#292929] p-3">
          <div className="text-[10px] tracking-[0.2em] uppercase text-[#B8B8B8]/70 mb-2">
            Camera View
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {["front", "side", "back"].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  setViewMode("3d");
                  setCameraPreset(preset);
                }}
                className={`py-1.5 text-[10px] tracking-[0.18em] uppercase border transition ${
                  cameraPreset === preset && viewMode === "3d"
                    ? "border-[#641C32] bg-[#641C32] text-[#F1F0ED]"
                    : "border-[#292929] text-[#B8B8B8] hover:text-[#F1F0ED]"
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#080808] border border-[#292929] p-3">
          <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-[#B8B8B8]/70 mb-2">
            <span className="flex items-center gap-1">
              <Sun className="w-3 h-3" /> Lighting
            </span>
            <span>{Math.round(zoom * 100)}%</span>
          </div>
          <div className="flex items-center gap-1.5">
            {[
              { id: "studio", label: "Studio" },
              { id: "rim", label: "Rim" },
              { id: "burgundy", label: "Accent" },
            ].map((rig) => (
              <button
                key={rig.id}
                type="button"
                onClick={() => setLightingRig(rig.id)}
                className={`flex-1 py-1.5 text-[10px] tracking-[0.15em] uppercase border transition ${
                  lightingRig === rig.id
                    ? "border-[#641C32] text-[#F1F0ED] bg-[#641C32]/30"
                    : "border-[#292929] text-[#B8B8B8]"
                }`}
              >
                {rig.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() =>
                setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))
              }
              aria-label="Zoom out"
              className="p-1.5 border border-[#292929] text-[#B8B8B8] hover:text-[#F1F0ED]"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() =>
                setZoom((z) => Math.min(1.55, Number((z + 0.15).toFixed(2))))
              }
              aria-label="Zoom in"
              className="p-1.5 border border-[#292929] text-[#B8B8B8] hover:text-[#F1F0ED]"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="bg-[#080808] border border-[#292929] p-3">
          <div className="text-[10px] tracking-[0.2em] uppercase text-[#B8B8B8]/70 mb-2">
            Fabric Dye Swatch
          </div>
          <div className="flex items-center gap-2">
            {COLOR_SWATCHES.map((swatch) => (
              <button
                key={swatch.id}
                type="button"
                onClick={() => onColorChange(swatch.id)}
                title={swatch.name}
                aria-label={swatch.name}
                className={`w-6 h-6 rounded-full border transition ${
                  colorId === swatch.id
                    ? "border-[#F1F0ED] ring-2 ring-[#641C32] scale-110"
                    : "border-[#292929] opacity-80 hover:opacity-100"
                }`}
                style={{ backgroundColor: swatch.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [showOpening, setShowOpening] = useState(true);
  const [openingExiting, setOpeningExiting] = useState(false);

  const [activeCategory, setActiveCategory] = useState("All");
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [showroom3DOpen, setShowroom3DOpen] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [detailColor, setDetailColor] = useState("pure-black");
  const [detailSize, setDetailSize] = useState("L");
  const [detailImageKey, setDetailImageKey] = useState("front");
  const [detail3DActive, setDetail3DActive] = useState(false);

  const [bag, setBag] = useState([
    {
      id: "zv-tee-01",
      name: "Monolith Boxy Heavy Tee",
      price: 340,
      size: "L",
      colorId: "pure-black",
      qty: 1,
      image: PRODUCTS[0].images.front,
    },
  ]);
  const [wishlist, setWishlist] = useState(["zv-jacket-06", "zv-shoe-07"]);

  const [scrollY, setScrollY] = useState(0);
  const catalogRef = useRef(null);

  useEffect(() => {
    const t1 = setTimeout(() => setOpeningExiting(true), 1250);
    const t2 = setTimeout(() => setShowOpening(false), 1950);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY || 0);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "All") return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const similarProducts = useMemo(() => {
    if (!selectedProduct) return [];
    return PRODUCTS.filter((p) => p.id !== selectedProduct.id).slice(0, 3);
  }, [selectedProduct]);

  const bagCount = useMemo(
    () => bag.reduce((sum, item) => sum + item.qty, 0),
    [bag]
  );

  const bagSubtotal = useMemo(
    () => bag.reduce((sum, item) => sum + item.price * item.qty, 0),
    [bag]
  );

  const openProductDetail = (product, startIn3D = false) => {
    setSelectedProduct(product);
    setDetailColor(product.defaultColor);
    setDetailSize(product.sizes[Math.min(2, product.sizes.length - 1)]);
    setDetailImageKey("front");
    setDetail3DActive(startIn3D);
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const addToBag = (product, size, colorId) => {
    setCheckoutComplete(false);
    setBag((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.id === product.id &&
          item.size === size &&
          item.colorId === colorId
      );
      if (idx > -1) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + 1 };
        return copy;
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          size,
          colorId,
          qty: 1,
          image: product.images.front,
        },
      ];
    });
    setBagOpen(true);
  };

  const updateBagQty = (index, delta) => {
    setBag((prev) =>
      prev
        .map((item, idx) =>
          idx === index ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeBagItem = (index) => {
    setBag((prev) => prev.filter((_, idx) => idx !== index));
  };

  const moveWishlistToBag = (product) => {
    addToBag(product, product.sizes[0], product.defaultColor);
    setWishlistOpen(false);
  };

  const scrollToCatalog = (category = "All") => {
    setActiveCategory(category);
    setNavDrawerOpen(false);
    setTimeout(() => {
      catalogRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  return (
    <div className="min-h-screen bg-[#080808] text-[#F1F0ED] selection:bg-[#641C32] selection:text-[#F1F0ED]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap');
        .font-editorial { font-family: 'Cormorant Garamond', Georgia, serif; }
        .font-sans-luxury { font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif; }
        @keyframes zervoReveal {
          from { opacity: 0; transform: translateY(14px); letter-spacing: 0.45em; }
          to { opacity: 1; transform: translateY(0); letter-spacing: 0.34em; }
        }
        .animate-zervo-reveal { animation: zervoReveal 1.1s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
      `}</style>

      {showOpening && (
        <div
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080808] transition-all duration-700 ${
            openingExiting
              ? "opacity-0 -translate-y-6 pointer-events-none"
              : "opacity-100"
          }`}
        >
          <div className="w-16 h-[1px] bg-[#641C32] mb-6" />
          <div className="font-editorial text-5xl sm:text-7xl tracking-[0.34em] text-[#F1F0ED] animate-zervo-reveal">
            ZERVO
          </div>
          <div className="mt-3 text-[11px] tracking-[0.35em] uppercase text-[#B8B8B8]">
            BEYOND ORDINARY
          </div>
        </div>
      )}

      <header className="sticky top-0 z-40 border-b border-[#292929]/80 bg-[#080808]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 h-16">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setNavDrawerOpen(true)}
              aria-label="Open navigation drawer"
              className="flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase text-[#B8B8B8] hover:text-[#F1F0ED] transition"
            >
              <Menu className="w-4 h-4" />
              <span className="hidden sm:inline">Index</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-editorial text-2xl sm:text-3xl tracking-[0.32em] text-[#F1F0ED]"
          >
            ZERVO
          </button>

          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => setShowroom3DOpen(true)}
              className="group flex items-center gap-1.5 border border-[#641C32]/70 bg-[#181818] hover:bg-[#641C32] px-3 py-1.5 text-[10px] tracking-[0.22em] uppercase text-[#F1F0ED] transition"
            >
              <Box className="w-3.5 h-3.5 text-[#F1F0ED]" />
              <span>3D Showroom</span>
            </button>

            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              aria-label="Wishlist"
              className="relative flex items-center gap-1 text-[#B8B8B8] hover:text-[#F1F0ED] transition"
            >
              <Heart className="w-4 h-4" />
              <span className="text-[11px] tracking-[0.12em]">
                {wishlist.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setBagOpen(true)}
              aria-label="Shopping Bag"
              className="relative flex items-center gap-1.5 text-[#F1F0ED] hover:text-[#B8B8B8] transition"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-[11px] tracking-[0.12em]">{bagCount}</span>
            </button>
          </div>
        </div>
      </header>

      <section className="relative min-h-[88vh] flex items-end bg-[#181818] overflow-hidden border-b border-[#292929]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-70 transition-transform duration-100"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=2000&q=85')",
            transform: `translateY(${Math.min(
              scrollY * 0.16,
              90
            )}px) scale(1.06)`,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, #080808 0%, rgba(24,24,24,0.45) 55%, rgba(8,8,8,0.25) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 pb-16 sm:pb-24 pt-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 border border-[#292929] bg-[#080808]/75 px-3.5 py-1.5 text-[10px] tracking-[0.28em] uppercase text-[#B8B8B8] mb-6">
              <Sparkles className="w-3 h-3 text-[#641C32]" />
              <span>Autumn / Winter Atelier Campaign</span>
            </div>

            <h1 className="font-editorial text-5xl sm:text-7xl lg:text-8xl font-normal tracking-[0.04em] leading-[0.98] text-[#F1F0ED]">
              BEYOND ORDINARY.
            </h1>
            <p className="mt-5 text-base sm:text-xl font-light tracking-[0.06em] text-[#B8B8B8] max-w-xl">
              Redefining the art of oversized fashion.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToCatalog("All")}
                className="group inline-flex items-center gap-3 border border-[#641C32] bg-[#641C32] hover:bg-[#F1F0ED] hover:text-[#080808] hover:border-[#F1F0ED] px-7 py-3.5 text-[11px] font-medium tracking-[0.24em] uppercase text-[#F1F0ED] transition-all duration-300"
              >
                <span>DISCOVER THE COLLECTION</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => setShowroom3DOpen(true)}
                className="inline-flex items-center gap-2 border border-[#292929] bg-[#181818]/85 hover:border-[#641C32] px-6 py-3.5 text-[11px] tracking-[0.22em] uppercase text-[#F1F0ED] transition"
              >
                <Box className="w-4 h-4 text-[#641C32]" />
                <span>Enter 3D Showroom</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={catalogRef}
        className="mx-auto max-w-[1440px] px-5 sm:px-8 py-16 sm:py-24"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#292929] pb-8 mb-12">
          <div>
            <div className="text-[10px] tracking-[0.3em] uppercase text-[#641C32]">
              Curated Catalog
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#F1F0ED] mt-2">
              {activeCategory === "All"
                ? "Complete Showroom Archive"
                : activeCategory}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 text-[11px] tracking-[0.18em] uppercase border transition ${
                    active
                      ? "bg-[#641C32] border-[#641C32] text-[#F1F0ED]"
                      : "bg-[#181818] border-[#292929] text-[#B8B8B8] hover:text-[#F1F0ED]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8">
          {filteredProducts.map((product, idx) => {
            const spanClass =
              activeCategory === "All"
                ? idx === 0 || idx === 4
                  ? "lg:col-span-7"
                  : idx === 1 || idx === 5
                  ? "lg:col-span-5"
                  : "lg:col-span-6"
                : "lg:col-span-6";

            const isWishlisted = wishlist.includes(product.id);

            return (
              <article
                key={product.id}
                className={`${spanClass} group relative flex flex-col bg-[#181818] border border-[#292929] overflow-hidden`}
              >
                <div
                  onClick={() => openProductDetail(product, false)}
                  className="relative aspect-[4/5] w-full overflow-hidden bg-[#080808] cursor-pointer"
                >
                  <img
                    src={product.images.front}
                    alt={product.name}
                    className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:opacity-0"
                  />
                  <img
                    src={product.images.back}
                    alt={`${product.name} reverse view`}
                    className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
                  />

                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="bg-[#080808]/85 border border-[#292929] px-3 py-1 text-[10px] tracking-[0.22em] uppercase text-[#B8B8B8]">
                      {product.category}
                    </span>
                  </div>

                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="absolute top-4 right-4 flex flex-col gap-2"
                  >
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={`Wishlist ${product.name}`}
                      className={`p-2.5 border transition ${
                        isWishlisted
                          ? "bg-[#641C32] border-[#641C32] text-[#F1F0ED]"
                          : "bg-[#080808]/80 border-[#292929] text-[#B8B8B8] hover:text-[#F1F0ED]"
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          isWishlisted ? "fill-current" : ""
                        }`}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => openProductDetail(product, true)}
                      aria-label={`3D view ${product.name}`}
                      className="p-2.5 bg-[#080808]/80 border border-[#292929] text-[#B8B8B8] hover:border-[#641C32] hover:text-[#F1F0ED] transition"
                    >
                      <Box className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-[#080808]/95 border-t border-[#292929] px-5 py-3.5 flex items-center justify-between">
                    <span className="text-[11px] tracking-[0.2em] uppercase text-[#F1F0ED]">
                      Inspect Silhouette & Fabric
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#641C32]" />
                  </div>
                </div>

                <div className="flex items-start justify-between gap-4 p-5">
                  <div>
                    <div className="text-[10px] tracking-[0.22em] uppercase text-[#B8B8B8]/70">
                      {product.subtitle}
                    </div>
                    <h3
                      onClick={() => openProductDetail(product, false)}
                      className="font-editorial text-2xl text-[#F1F0ED] mt-1 cursor-pointer hover:text-[#B8B8B8] transition"
                    >
                      {product.name}
                    </h3>
                  </div>
                  <div className="text-sm font-medium tracking-[0.12em] text-[#F1F0ED] whitespace-nowrap">
                    ${product.price.toLocaleString()}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-24 space-y-12">
          <div className="border-t border-[#292929] pt-12">
            <div className="text-[10px] tracking-[0.3em] uppercase text-[#641C32]">
              Editorial Chapters
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#F1F0ED] mt-2">
              Eight Pillars of ZERVO
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(CATEGORY_EDITORIALS).map(([catName, chapter]) => (
              <div
                key={catName}
                onClick={() => scrollToCatalog(catName)}
                className="group relative h-[320px] sm:h-[380px] overflow-hidden border border-[#292929] bg-[#181818] cursor-pointer"
              >
                <img
                  src={chapter.image}
                  alt={catName}
                  className="h-full w-full object-cover opacity-65 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col justify-end">
                  <div className="text-[10px] tracking-[0.26em] uppercase text-[#B8B8B8]">
                    {chapter.eyebrow}
                  </div>
                  <h3 className="font-editorial text-3xl text-[#F1F0ED] mt-1">
                    {chapter.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#B8B8B8]/85 mt-2 max-w-md">
                    {chapter.copy}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase text-[#F1F0ED] group-hover:text-[#641C32] transition">
                    <span>Explore {catName}</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#292929] bg-[#181818] px-5 sm:px-8 py-14">
        <div className="mx-auto max-w-[1440px] flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="font-editorial text-3xl tracking-[0.3em] text-[#F1F0ED]">
              ZERVO
            </div>
            <p className="text-xs tracking-[0.16em] uppercase text-[#B8B8B8]/70 mt-2">
              Milan • Paris • Tokyo • New York
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-[11px] tracking-[0.22em] uppercase text-[#B8B8B8]">
            <button
              type="button"
              onClick={() => setShowroom3DOpen(true)}
              className="hover:text-[#F1F0ED] transition"
            >
              3D Showroom
            </button>
            <button
              type="button"
              onClick={() => setSizeGuideOpen(true)}
              className="hover:text-[#F1F0ED] transition"
            >
              Size Guide
            </button>
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="hover:text-[#F1F0ED] transition"
            >
              Shopping Bag ({bagCount})
            </button>
          </div>
        </div>
      </footer>

      {navDrawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            onClick={() => setNavDrawerOpen(false)}
            className="fixed inset-0 bg-[#080808]/80 backdrop-blur-sm"
          />
          <aside className="relative z-10 w-full max-w-sm bg-[#181818] border-r border-[#292929] p-7 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between border-b border-[#292929] pb-5">
                <span className="font-editorial text-3xl tracking-[0.25em]">
                  ZERVO
                </span>
                <button
                  type="button"
                  onClick={() => setNavDrawerOpen(false)}
                  aria-label="Close navigation"
                  className="p-2 text-[#B8B8B8] hover:text-[#F1F0ED]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="mt-7 flex flex-col gap-3">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => scrollToCatalog(cat)}
                    className={`text-left font-editorial text-2xl transition ${
                      activeCategory === cat
                        ? "text-[#F1F0ED] translate-x-1"
                        : "text-[#B8B8B8] hover:text-[#F1F0ED]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </nav>
            </div>
            <div className="pt-8 border-t border-[#292929]">
              <button
                type="button"
                onClick={() => {
                  setNavDrawerOpen(false);
                  setShowroom3DOpen(true);
                }}
                className="w-full py-3 bg-[#641C32] text-[#F1F0ED] text-[11px] tracking-[0.24em] uppercase"
              >
                Launch Interactive 3D Showroom
              </button>
            </div>
          </aside>
        </div>
      )}

      {showroom3DOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div
            onClick={() => setShowroom3DOpen(false)}
            className="fixed inset-0 bg-[#080808]/85 backdrop-blur-md"
          />
          <div className="relative z-10 w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#080808] border border-[#292929] p-5 sm:p-8">
            <div className="flex items-center justify-between border-b border-[#292929] pb-4 mb-6">
              <div>
                <div className="text-[10px] tracking-[0.28em] uppercase text-[#641C32]">
                  Three.js Spatial Inspection
                </div>
                <h3 className="font-editorial text-3xl text-[#F1F0ED]">
                  ZERVO 3D Garment Showroom
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowroom3DOpen(false)}
                aria-label="Close 3D Showroom"
                className="p-2 border border-[#292929] text-[#B8B8B8] hover:text-[#F1F0ED]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8">
                <Garment3DViewer
                  product={selectedProduct || PRODUCTS[0]}
                  colorId={detailColor}
                  onColorChange={setDetailColor}
                />
              </div>
              <div className="lg:col-span-4 flex flex-col justify-between gap-4">
                <div>
                  <div className="text-[10px] tracking-[0.22em] uppercase text-[#B8B8B8]/70 mb-3">
                    Select Garment for 3D Study
                  </div>
                  <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                    {PRODUCTS.map((p) => {
                      const isSel =
                        (selectedProduct || PRODUCTS[0]).id === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            setSelectedProduct(p);
                            setDetailColor(p.defaultColor);
                          }}
                          className={`w-full text-left p-3 border transition flex items-center justify-between ${
                            isSel
                              ? "border-[#641C32] bg-[#181818] text-[#F1F0ED]"
                              : "border-[#292929] bg-[#080808] text-[#B8B8B8] hover:text-[#F1F0ED]"
                          }`}
                        >
                          <div>
                            <div className="text-xs font-medium">{p.name}</div>
                            <div className="text-[10px] uppercase tracking-[0.16em] opacity-65">
                              {p.category}
                            </div>
                          </div>
                          <span className="text-xs">${p.price}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const p = selectedProduct || PRODUCTS[0];
                    setShowroom3DOpen(false);
                    openProductDetail(p, false);
                  }}
                  className="w-full py-3 bg-[#641C32] text-[#F1F0ED] text-[11px] tracking-[0.22em] uppercase"
                >
                  Open Full Product Dossier
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedProduct && !showroom3DOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
          <div
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 bg-[#080808]/85 backdrop-blur-md"
          />
          <div className="relative z-10 w-full max-w-6xl max-h-[93vh] overflow-y-auto bg-[#181818] border border-[#292929] p-5 sm:p-8">
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
              className="absolute top-5 right-5 z-20 p-2.5 bg-[#080808] border border-[#292929] text-[#B8B8B8] hover:text-[#F1F0ED]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-4">
                {detail3DActive ? (
                  <Garment3DViewer
                    product={selectedProduct}
                    colorId={detailColor}
                    onColorChange={setDetailColor}
                  />
                ) : (
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#080808] border border-[#292929]">
                    <img
                      src={selectedProduct.images[detailImageKey]}
                      alt={`${selectedProduct.name} ${detailImageKey}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { key: "front", label: "Front" },
                    { key: "back", label: "Back" },
                    { key: "side", label: "Side" },
                    { key: "macro", label: "Fabric Macro" },
                  ].map((view) => (
                    <button
                      key={view.key}
                      type="button"
                      onClick={() => {
                        setDetail3DActive(false);
                        setDetailImageKey(view.key);
                      }}
                      className={`px-3.5 py-2 text-[10px] tracking-[0.2em] uppercase border transition ${
                        !detail3DActive && detailImageKey === view.key
                          ? "border-[#F1F0ED] bg-[#F1F0ED] text-[#080808]"
                          : "border-[#292929] bg-[#080808] text-[#B8B8B8]"
                      }`}
                    >
                      {view.label}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => setDetail3DActive((prev) => !prev)}
                    className={`ml-auto inline-flex items-center gap-1.5 px-4 py-2 text-[10px] tracking-[0.22em] uppercase border transition ${
                      detail3DActive
                        ? "border-[#641C32] bg-[#641C32] text-[#F1F0ED]"
                        : "border-[#641C32] bg-[#641C32]/15 text-[#F1F0ED] hover:bg-[#641C32]"
                    }`}
                  >
                    <Box className="w-3.5 h-3.5" />
                    <span>{detail3DActive ? "Exit 3D VIEW" : "3D VIEW"}</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div>
                    <div className="text-[10px] tracking-[0.24em] uppercase text-[#641C32]">
                      {selectedProduct.showroom}
                    </div>
                    <h2 className="font-editorial text-4xl text-[#F1F0ED] mt-1">
                      {selectedProduct.name}
                    </h2>
                    <div className="text-xl font-medium tracking-[0.1em] text-[#F1F0ED] mt-2">
                      ${selectedProduct.price.toLocaleString()}
                    </div>
                  </div>

                  <div>
                    <div className="text-[10px] tracking-[0.2em] uppercase text-[#B8B8B8]/70 mb-2">
                      Colorway
                    </div>
                    <div className="flex items-center gap-2.5">
                      {COLOR_SWATCHES.map((sw) => (
                        <button
                          key={sw.id}
                          type="button"
                          onClick={() => setDetailColor(sw.id)}
                          className={`w-7 h-7 rounded-full border ${
                            detailColor === sw.id
                              ? "border-[#F1F0ED] ring-2 ring-[#641C32]"
                              : "border-[#292929]"
                          }`}
                          style={{ backgroundColor: sw.hex }}
                          aria-label={sw.name}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-[#B8B8B8]/70 mb-2">
                      <span>Size</span>
                      <button
                        type="button"
                        onClick={() => setSizeGuideOpen(true)}
                        className="inline-flex items-center gap-1 text-[#B8B8B8] hover:text-[#F1F0ED] underline underline-offset-4"
                      >
                        <Ruler className="w-3 h-3" /> Size Guide
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.sizes.map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setDetailSize(sz)}
                          className={`min-w-[48px] px-3 py-2 text-xs tracking-[0.14em] border transition ${
                            detailSize === sz
                              ? "bg-[#641C32] border-[#641C32] text-[#F1F0ED]"
                              : "bg-[#080808] border-[#292929] text-[#B8B8B8] hover:text-[#F1F0ED]"
                          }`}
                        >
                          {sz}
                    
