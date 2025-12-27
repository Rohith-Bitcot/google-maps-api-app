"use client";
import {
  APIProvider,
  Map,
  AdvancedMarker,
  Pin,
} from "@vis.gl/react-google-maps";
import { locations } from "../../utils/constants";
import { MarkerData } from "../../types/common-types";

const STATIC_MARKERS: MarkerData[] = locations.map((loc, index) => ({
  lat: loc.lat,
  lng: loc.lng,
  text: (index + 1).toString(),
  bg: index % 2 === 0 ? "#DB4437" : "#4285F4",
}));

export const App = () => {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!;
  const mapCenter = locations[0];

  return (
    <div
      style={{
        width: 326,
        height: 252,
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        opacity: 1,
        borderRadius: 10,
      }}
    >
      <APIProvider apiKey={apiKey}>
        <Map
          style={{ width: "100%", height: "100%" }}
          defaultCenter={mapCenter}
          defaultZoom={13}
          gestureHandling="greedy"
          disableDefaultUI
          mapId="DEMO_MAP_ID"
        >
          {STATIC_MARKERS.map((marker, index) => (
            <AdvancedMarker
              key={index}
              position={{ lat: marker.lat, lng: marker.lng }}
            >
              <Pin
                background={marker.bg}
                borderColor={marker.bg}
                glyphColor={"white"}
                glyph={marker.text}
              />
            </AdvancedMarker>
          ))}
        </Map>
      </APIProvider>
    </div>
  );
};
