"use client";
import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Lang, t } from "@/lib/i18n";
import { categories, Dataset } from "@/lib/data";
export default function MapView({ l }: { l: Lang }) {
  const host = useRef<HTMLDivElement>(null),
    map = useRef<L.Map | null>(null);
  const [data, setData] = useState<Dataset | null>(null),
    [error, setError] = useState(false),
    [query, setQuery] = useState(""),
    [layers, setLayers] = useState<string[]>(Object.keys(categories));
  useEffect(() => {
    if (!host.current) return;
    const instance = L.map(host.current, { scrollWheelZoom: false }).setView(
      [24.005, 89.242],
      14,
    );
    map.current = instance;
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(instance);
    const controller = new AbortController();
    fetch(
      (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/data/pabna-sample.geojson",
      { signal: controller.signal },
    )
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then(setData)
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      });
    return () => {
      controller.abort();
      instance.remove();
      map.current = null;
    };
  }, []);
  const visible =
    data?.features.filter(
      (f) =>
        layers.includes(f.properties.category) &&
        f.properties.name.toLowerCase().includes(query.trim().toLowerCase()),
    ) || [];
  useEffect(() => {
    const instance = map.current;
    if (!instance) return;
    const group = L.layerGroup().addTo(instance);
    for (const f of visible) {
      const [x, y] = f.geometry.coordinates,
        p = f.properties,
        info = document.createElement("div");
      info.textContent =
        p.name + " · " + categories[p.category].label + " · " + p.source;
      L.circleMarker([y, x], {
        radius: 9,
        color: "#17382d",
        weight: 2,
        fillColor: categories[p.category].color,
        fillOpacity: 1,
      })
        .bindPopup(info)
        .addTo(group);
    }
    return () => {
      group.remove();
    };
  }, [visible]);
  return (
    <>
      <div className="filters">
        <label>
          {t(l, "Find a sample point", "নমুনা পয়েন্ট খুঁজুন")}
          <input
            value={query}
            type="search"
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      <fieldset>
        <legend>
          {t(l, "Map layers and legend", "মানচিত্রের স্তর ও সংকেত")}
        </legend>
        <div className="layers">
          {Object.entries(categories).map(([k, c]) => (
            <label key={k}>
              <input
                type="checkbox"
                checked={layers.includes(k)}
                onChange={() =>
                  setLayers(
                    layers.includes(k)
                      ? layers.filter((v) => v !== k)
                      : [...layers, k],
                  )
                }
              />
              <i aria-hidden="true" style={{ background: c.color }} />
              {t(l, c.label, c.bn)}
            </label>
          ))}
        </div>
      </fieldset>
      <div
        className="map"
        ref={host}
        aria-label={t(
          l,
          "Map of synthetic sample points in Pabna",
          "পাবনায় কৃত্রিম নমুনা পয়েন্টের মানচিত্র",
        )}
      />
      <p role="status">
        {error
          ? t(l, "Map data could not be loaded.", "মানচিত্রের ডেটা লোড হয়নি।")
          : data
            ? visible.length +
              " " +
              t(l, "visible sample points", "টি দৃশ্যমান নমুনা পয়েন্ট")
            : t(l, "Loading sample data…", "নমুনা ডেটা লোড হচ্ছে…")}
      </p>
      <ul className="items">
        {visible.map((f) => (
          <li key={f.properties.name}>
            {f.properties.name} · {f.properties.source}
          </li>
        ))}
      </ul>
    </>
  );
}
