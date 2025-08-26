// src/pages/CustomerBook.jsx
import { useState } from "react";
import { useRide } from "../context/RideContext.jsx";
import { useNavigate } from "react-router-dom";
import { estimateFareKm, haversine } from "../utils/geoutils.js";
import { Button } from "../components/ui/button.jsx";
import { Input } from "../components/ui/input.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card.jsx";
import { Label } from "../components/ui/label.jsx";

export default function CustomerBook() {
  const { createRide } = useRide();
  const nav = useNavigate();

  // User inputs (default empty strings)
  const [fromLabel, setFromLabel] = useState("");
  const [toLabel, setToLabel] = useState("");

  // Fake geo coords (in real app you’d call Google Maps API or Geocoding API)
  const fakeLocations = {
    "MG Road, Bengaluru": { lat: 12.975, lng: 77.605 },
    "Koramangala, Bengaluru": { lat: 12.935, lng: 77.624 },
    "Indiranagar, Bengaluru": { lat: 12.978, lng: 77.640 },
    "Whitefield, Bengaluru": { lat: 12.969, lng: 77.749 }
  };

  const requestRide = () => {
    if (!fromLabel || !toLabel) {
      alert("Please enter both pickup and destination.");
      return;
    }

    // If known location use coords, otherwise default fake coords
    const from = { ...(fakeLocations[fromLabel] || { lat: 12.9716, lng: 77.5946 }), label: fromLabel };
    const to = { ...(fakeLocations[toLabel] || { lat: 12.9352, lng: 77.6245 }), label: toLabel };

    const distance = haversine(from.lat, from.lng, to.lat, to.lng);
    const fare = estimateFareKm(distance);

    createRide({ customerId: "SELF", from, to, fare });
    nav("/customer/nearby");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Request a Ride</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label>Pickup Location</Label>
          <Input
            type="text"
            placeholder="Enter pickup (e.g., MG Road)"
            value={fromLabel}
            onChange={(e) => setFromLabel(e.target.value)}
          />
        </div>
        <div>
          <Label>Drop-off Location</Label>
          <Input
            type="text"
            placeholder="Enter destination (e.g., Koramangala)"
            value={toLabel}
            onChange={(e) => setToLabel(e.target.value)}
          />
        </div>
        <Button onClick={requestRide}>Request Ride</Button>
        <p className="text-xs text-gray-500">
          (For demo: try inputs like <b>MG Road, Bengaluru</b>, <b>Koramangala, Bengaluru</b>, 
          <b>Indiranagar, Bengaluru</b>, <b>Whitefield, Bengaluru</b>)
        </p>
      </CardContent>
    </Card>
  );
}
