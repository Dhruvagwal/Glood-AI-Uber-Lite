// src/pages/CustomerNearby.jsx
import { useEffect, useState } from "react";
import { useRide } from "../context/RideContext.jsx";

export default function CustomerNearby() {
  const { ride, getNearbyDrivers } = useRide();
  const [list, setList] = useState([]);

  useEffect(() => {
    if (ride?.from) {
      setList(getNearbyDrivers({ lat: ride.from.lat, lng: ride.from.lng, radiusKm: 10 }));
    }
  }, [ride]);

  if (!ride) return <p>No active ride.</p>;

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold">Nearby drivers (within 10 km)</h2>
      <p className="text-sm text-gray-600">Waiting for a driver to accept your ride...</p>

      {ride.status === "CONFIRMED" && (
        <div className="rounded border bg-green-50 p-3 text-sm">
          ✅ Driver <b>{ride.driverName || ride.driverId}</b> has accepted your ride!  
          Share this OTP with them: <span className="font-mono">{ride.otp}</span>
        </div>
      )}

      <ul className="space-y-2">
        {list.map((d) => (
          <li
            key={d.id}
            className="flex items-center justify-between rounded border bg-white p-3"
          >
            <div>
              <div className="font-medium">{d.name || d.email}</div>
              <div className="text-xs text-gray-500">{d.dist.toFixed(2)} km away</div>
            </div>
            <span className="text-xs text-gray-400">Available</span>
          </li>
        ))}
      </ul>

      {list.length === 0 && (
        <p className="text-sm text-gray-600">No drivers online nearby. Try again shortly.</p>
      )}
    </div>
  );
}
