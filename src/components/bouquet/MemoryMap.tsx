import { useEffect, useRef } from "react";
import { Plus, Minus, Compass } from "lucide-react";
import { motion } from "motion/react";
import { Reveal } from "./Reveal";
import { useSiteContent } from "@/hooks/useSiteContent";

export function MemoryMap() {
  const { content } = useSiteContent();
  const rawLocations = content.map.locations || [];

  // Filter out NMIT/Nitte Meenakshi from locations to ensure it is never shown
  const locations = rawLocations.filter(
    (loc: any) =>
      !loc.name.toLowerCase().includes("nitte") &&
      !loc.name.toLowerCase().includes("meenakshi")
  );

  // Recalculate center and zoom if NMIT was in rawLocations but filtered out
  const hasNmit = rawLocations.some(
    (loc: any) =>
      loc.name.toLowerCase().includes("nitte") ||
      loc.name.toLowerCase().includes("meenakshi")
  );

  let center = content.map.center;
  let zoom = content.map.zoom;

  if (hasNmit && locations.length > 0) {
    const sumLat = locations.reduce((sum: number, loc: any) => sum + loc.coords[0], 0);
    const sumLng = locations.reduce((sum: number, loc: any) => sum + loc.coords[1], 0);
    center = [sumLat / locations.length, sumLng / locations.length];
    zoom = 16;
  }

  const { path } = content.map;

  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<any>(null);

  useEffect(() => {
    let active = true;

    async function initMap() {
      // 1. Inject Leaflet CSS
      if (!document.getElementById("leaflet-css")) {
        const link = document.createElement("link");
        link.id = "leaflet-css";
        link.rel = "stylesheet";
        link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        document.head.appendChild(link);
      }

      // 2. Inject Leaflet JS script
      if (!(window as any).L) {
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
          script.async = true;
          script.onload = () => resolve();
          script.onerror = () => reject(new Error("Failed to load Leaflet"));
          document.body.appendChild(script);
        });
      }

      if (!active || !mapRef.current || leafletMapRef.current) return;

      const L = (window as any).L;
      if (!L) return;

      // Create Leaflet map instance centered on Vietnam
      const mapInstance = L.map(mapRef.current, {
        zoomControl: false,
        attributionControl: false,
        scrollWheelZoom: false, // Prevent page scroll hijack
      }).setView(center, zoom);

      leafletMapRef.current = mapInstance;

      // Add Google Maps streets tiles (original maps application design)
      L.tileLayer("https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}", {
        maxZoom: 20,
        subdomains: ["mt0", "mt1", "mt2", "mt3"],
      }).addTo(mapInstance);

      // Define a custom premium red map pin SVG
      const redPinIcon = L.divIcon({
        className: "custom-leaflet-marker",
        html: `
          <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; filter: drop-shadow(0 4px 8px rgba(0,0,0,0.4));">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2Z" fill="#ef4444" stroke="#ffffff" stroke-width="1.5"/>
              <circle cx="12" cy="9" r="3" fill="#ffffff"/>
            </svg>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
      });

      // Define a custom premium blue map pin SVG
      const bluePinIcon = L.divIcon({
        className: "custom-leaflet-marker",
        html: `
          <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; filter: drop-shadow(0 4px 8px rgba(0,0,0,0.4));">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2Z" fill="#3b82f6" stroke="#ffffff" stroke-width="1.5"/>
              <circle cx="12" cy="9" r="3" fill="#ffffff"/>
            </svg>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
      });

      // Define a custom premium orange map pin SVG
      const orangePinIcon = L.divIcon({
        className: "custom-leaflet-marker",
        html: `
          <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; filter: drop-shadow(0 4px 8px rgba(0,0,0,0.4));">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2Z" fill="#f97316" stroke="#ffffff" stroke-width="1.5"/>
              <circle cx="12" cy="9" r="3" fill="#ffffff"/>
            </svg>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
      });

      // Draw dashed path between coordinates
      if (path && path.length > 0) {
        L.polyline(path, {
          color: "#f472b6",
          weight: 3.5,
          dashArray: "6, 12",
          opacity: 0.85,
        }).addTo(mapInstance);
      }

      // Add markers for locations
      locations.forEach((loc: any) => {
        let icon = redPinIcon;
        let popupColor = "#ef4444";

        const nameLower = (loc.name || "").toLowerCase();
        if (nameLower.includes("scooty")) {
          icon = orangePinIcon;
          popupColor = "#f97316";
        } else if (nameLower.includes("college") || nameLower.includes("vision")) {
          icon = bluePinIcon;
          popupColor = "#3b82f6";
        } else if (nameLower.includes("nitte") || nameLower.includes("meenakshi")) {
          icon = redPinIcon;
          popupColor = "#ef4444";
        }

        const markerOptions = { icon };
        const marker = L.marker(loc.coords, markerOptions).addTo(mapInstance);

        marker.bindPopup(`
          <div style="color: #1e293b; font-family: sans-serif; font-size: 13px; padding: 4px;">
            <b style="font-size: 15px; color: ${popupColor};">${loc.name}</b><br/>
            <span style="color: #475569; font-style: italic;">${loc.desc}</span>
          </div>
        `);

        // Add a permanent tooltip
        marker.bindTooltip(loc.name, {
          permanent: true,
          direction: 'top',
          className: 'custom-map-tooltip',
          offset: [0, -32]
        });
      });
    }

    initMap().catch((err) => console.error("Could not load Leaflet Map:", err));

    return () => {
      active = false;
      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
        leafletMapRef.current = null;
      }
    };
  }, [JSON.stringify(center), zoom, JSON.stringify(locations), JSON.stringify(path)]);

  const zoomIn = () => {
    if (leafletMapRef.current) {
      leafletMapRef.current.zoomIn();
    }
  };

  const zoomOut = () => {
    if (leafletMapRef.current) {
      leafletMapRef.current.zoomOut();
    }
  };

  return (
    <section className="w-full max-w-2xl mx-auto px-4 py-8">
      <Reveal className="mb-10 text-center">
        <h2 className="font-serif text-5xl md:text-6xl italic text-pink-100 drop-shadow-md">memory map</h2>
        <p className="mt-3 text-sm tracking-[0.2em] text-pink-300 uppercase font-semibold drop-shadow-sm">
          where our paths crossed
        </p>
      </Reveal>
      <Reveal className="w-full">
        {/* Glassmorphic Map container */}
        <div className="relative overflow-hidden rounded-3xl" style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(244,114,182,0.04) 50%, rgba(168,85,247,0.03) 100%)",
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(255,255,255,0.1)",
          boxShadow: "0 25px 60px -15px rgba(4,47,38,0.4), 0 0 40px rgba(244,114,182,0.06), inset 0 1px 0 rgba(255,255,255,0.06)",
        }}>
          
          {/* Map wrapper */}
          <div className="relative">
            <div ref={mapRef} className="h-72 w-full sm:h-96 bg-neutral-950 z-10" />

            {/* Custom Overlay Zoom Controls */}
            <div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
              <button
                type="button"
                onClick={zoomIn}
                aria-label="Zoom in"
                className="grid h-9 w-9 place-items-center rounded-xl text-white shadow-lg transition-all duration-200 cursor-pointer hover:scale-110"
                style={{
                  background: "linear-gradient(135deg, rgba(15,23,42,0.9), rgba(30,19,56,0.85))",
                  border: "1px solid rgba(255,255,255,0.12)",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                }}
              >
                <Plus className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={zoomOut}
                aria-label="Zoom out"
                className="grid h-9 w-9 place-items-center rounded-xl text-white shadow-lg transition-all duration-200 cursor-pointer hover:scale-110"
                style={{
                  background: "linear-gradient(135deg, rgba(15,23,42,0.9), rgba(30,19,56,0.85))",
                  border: "1px solid rgba(255,255,255,0.12)",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                }}
              >
                <Minus className="h-4 w-4" />
              </button>
            </div>

            {/* Float Compass Indicator */}
            <div className="absolute bottom-4 right-4 z-20 pointer-events-none">
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              >
                <Compass className="h-8 w-8 text-pink-300/50" />
              </motion.div>
            </div>
          </div>

          {/* Description Section */}
          <div className="flex items-center justify-between px-6 py-5 border-t border-white/5" style={{
            background: "linear-gradient(135deg, rgba(10,10,20,0.85) 0%, rgba(30,19,56,0.7) 100%)",
          }}>
            <div>
              <p className="text-[10px] font-sans tracking-[0.35em] text-pink-300/60 uppercase font-semibold">
                Memory Map
              </p>
              <p className="mt-1 font-serif text-2xl italic text-pink-200">
                {content.map.title || "Bangalore"}
              </p>
            </div>
            <p className="text-xs text-pink-300/50 italic">
              our paths crossed
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}