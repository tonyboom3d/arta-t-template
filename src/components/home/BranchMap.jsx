import { MapContainer, Marker, TileLayer, Tooltip, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const pinIcon = (active) =>
  L.divIcon({
    className: "arta-map-pin",
    html: `<span style="display:block;width:${active ? 18 : 13}px;height:${
      active ? 18 : 13
    }px;border-radius:999px;background:#fff;border:3px solid #0d0d0d;box-shadow:0 0 0 4px rgba(255,255,255,0.5)"></span>`,
    iconSize: active ? [18, 18] : [13, 13],
    iconAnchor: active ? [9, 9] : [6.5, 6.5],
  });

function MapClick({ onOpen }) {
  useMapEvents({ click: onOpen });
  return null;
}

export default function BranchMap({ branches, selectedId, onSelect, onOpen }) {
  return (
    <MapContainer
      center={[32.0136, 34.7874]}
      zoom={11}
      scrollWheelZoom={false}
      className="h-full w-full"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />
      <MapClick onOpen={onOpen} />
      {branches.map((branch) => (
        <Marker
          key={branch.id}
          position={[branch.lat, branch.lng]}
          icon={pinIcon(branch.id === selectedId)}
          eventHandlers={{ click: () => onSelect(branch.id) }}
        >
          <Tooltip direction="top" offset={[0, -12]}>
            {branch.name}
          </Tooltip>
        </Marker>
      ))}
    </MapContainer>
  );
}