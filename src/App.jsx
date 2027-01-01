import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const PRODUCTS = [
  {
    id: 1,
    name: "Obsidian Structured Overcoat",
    category: "Outerwear",
    price: 490,
    tag: "FW27",
    accent: "#2B2B2B",
  },
  {
    id: 2,
    name: "Architectural Pleated Wide Trouser",
    category: "Tailoring",
    price: 260,
    tag: "Core",
    accent: "#3A3632",
  },
  {
    id: 3,
    name: "Nocturne Heavyweight Hoodie",
    category: "Essentials",
    price: 210,
    tag: "Limited",
    accent: "#1C1C1C",
  },
  {
    id: 4,
    name: "Monolith Leather Derby",
    category: "Footwear",
    price: 380,
    tag: "Atelier",
    accent: "#262320",
  },
];

function HeroCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const geometry = new THREE.TorusKnotGeometry(1.15, 0.34, 180, 28);
    const material = new THREE.MeshStandardMaterial({
      color: "#F1F0ED",
      metalness: 0.78,
      roughness: 0.22,
      wireframe: false,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const keyLight = new THREE.DirectionalLight("#FFFFFF", 2.2);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight("#A38F78", 3, 15);
    rimLight.position.set(-4, -2, 3);
    scene.add(rimLight);

    scene.add(new THREE.AmbientLight("#404040", 1.2));

    let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      mesh.rotation.x += 0.004;
      mesh.rotation.y += 0.007;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="h-[340px] w-full md:h-[420px]" />;
}

export default function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="min-h-screen bg-[#080808] text-[#F1F0ED] selection:bg-[#F1F0ED] selection:text-[#080808]">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#080808]/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="text-lg font-semibold tracking-[0.35em]">ZERVO</div>
          <nav className="hidden gap-8 text-xs uppercase tracking-[0.2em] text-white/70 md:flex">
            <a href="#collection" className="hover:text-white">
              Collection
            </a>
            <a href="#atelier" className="hover:text-white">
              Atelier
            </a>
          </nav>
          <button
            onClick={() => setCartOpen(true)}
            className="rounded-full border border-white/20 px-4 py-1.5 text-xs uppercase tracking-[0.18em] hover:border-white"
          >
            Bag ({totalCount})
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        <section className="grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-white/50">
              Beyond Ordinary
            </p>
            <h1 className="text-4xl font-light leading-tight tracking-tight md:text-6xl">
              Sculpted silhouettes for quiet authority.
            </h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/65">
              Architectural garments crafted in low-volume runs with tactile
              matte finishes and interactive 3D presentation.
            </p>
            <div className="mt-8 flex gap-4">
              <a
                href="#collection"
                className="bg-[#F1F0ED] px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#080808] hover:bg-white"
              >
                Explore Pieces
              </a>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
            <HeroCanvas />
          </div>
        </section>

        <section id="collection" className="py-14">
          <div className="mb-8 flex items-end justify-between border-b border-white/10 pb-4">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-white/45">
                Selected Drops
              </p>
              <h2 className="mt-1 text-2xl font-light">ZERVO Storefront</h2>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.map((product) => (
              <article
                key={product.id}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.02] p-5"
              >
                <div>
                  <div
                    className="mb-5 flex h-44 items-end rounded-lg p-4"
                    style={{
                      background: `linear-gradient(160deg, ${product.accent}, #0d0d0d)`,
                    }}
                  >
                    <span className="rounded border border-white/15 bg-black/40 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em]">
                      {product.tag}
                    </span>
                  </div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-white/45">
                    {product.category}
                  </p>
                  <h3 className="mt-1 text-base font-medium leading-snug">
                    {product.name}
                  </h3>
                </div>

                <div className="mt-6 flex items-center justify-between pt-2">
                  <span className="text-sm text-white/85">${product.price}</span>
                  <button
                    onClick={() => addToCart(product)}
                    className="border border-white/25 px-3.5 py-1.5 text-xs uppercase tracking-[0.15em] hover:bg-[#F1F0ED] hover:text-[#080808]"
                  >
                    Add
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer
        id="atelier"
        className="mt-16 border-t border-white/10 py-8 text-center text-xs tracking-[0.2em] text-white/45"
      >
        ZERVO ATELIER — ALL RIGHTS RESERVED
      </footer>

      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs">
          <div className="flex h-full w-full max-w-sm flex-col justify-between border-l border-white/15 bg-[#0c0c0c] p-6">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="text-sm uppercase tracking-[0.25em]">Your Bag</h3>
                <button
                  onClick={() => setCartOpen(false)}
                  className="text-xs uppercase text-white/60 hover:text-white"
                >
                  Close
                </button>
              </div>

              {cart.length === 0 ? (
                <p className="mt-8 text-sm text-white/50">Bag is currently empty.</p>
              ) : (
                <ul className="mt-4 space-y-4">
                  {cart.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between border-b border-white/10 pb-3 text-sm"
                    >
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-xs text-white/50">Qty: {item.qty}</p>
                      </div>
                      <span>${item.price * item.qty}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-white/10 pt-4">
              <div className="mb-4 flex justify-between text-sm">
                <span className="text-white/60">Subtotal</span>
                <span>${totalPrice}</span>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="w-full bg-[#F1F0ED] py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#080808]"
              >
                Checkout Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
