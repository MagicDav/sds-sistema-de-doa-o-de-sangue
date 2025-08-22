import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Corrigir ícone do marcador (senão fica bugado no React)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl: require("leaflet/dist/images/marker-icon.png"),
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
});

export default function MapaSection() {
  const [posicao, setPosicao] = useState([-8.8383, 13.2344]); // Luanda como default

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setPosicao([pos.coords.latitude, pos.coords.longitude]);
        },
        (err) => {
          console.error("Erro ao pegar localização:", err);
        }
      );
    }
  }, []);

  return (
    <section className="mapa-section" style={{ width: "100%", marginTop: 100, }}>
      <div className="container">
        <h2 className="text-2xl font-bold mb-4">📍 Nossa Localização</h2>
        <p className="mb-4">Veja onde estamos e encontre-nos facilmente.</p>
        <div style={{ height: "500px", width: "100%", borderRadius: "12px", overflow: "hidden" }}>
          <MapContainer center={posicao} zoom={14} style={{ height: "100%", width: "100%" }}>
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />
            <Marker position={posicao}>
              <Popup>📍 Você está aqui!</Popup>
            </Marker>

            {/* Marcador fixo do hospital */}
            <Marker position={[-8.8383, 13.2344]}>
              <Popup>🏥 Hospital Central de Luanda</Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>
    </section>
  );
}
