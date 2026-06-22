import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import "./Map.css";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41], // Fixed: standard width and height
  iconAnchor: [12, 41], // Fixed: anchors the very bottom-tip of the pin
  popupAnchor: [1, -34],
});
L.Marker.prototype.options.icon = DefaultIcon;
const Map = (props) => {
  const { className, style, center } = props;
  const centerPosition = center || [51.505, -0.09];
  return (
    <div className={`map ${className}`} style={style}>
      <MapContainer
        center={centerPosition}
        zoom={13}
        scrollWheelZoom={true}
        style={{ width: "100%", height: "100%" }}
      >
        {/* OpenStreetMap provides the free map tiles */}
        <TileLayer
          attribution='&copy; <a href="https://openstreetmap.org">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Adds a standard marker pin */}
        <Marker position={centerPosition}>
          {/* Adds a popup window when clicking the marker */}
          <Popup>
            A pretty CSS3 popup. <br /> Easily customizable.
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default Map;
