// src/context/RideContext.jsx
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { storage } from "../utils/storage.js";
import { haversine } from "../utils/geoutils.js";

const RideContext = createContext(null);

export function RideProvider({ children }) {
  const [ride, setRide] = useState(storage.get("currentRide", null));
  useEffect(() => storage.set("currentRide", ride), [ride]);

  const clearRide = () => setRide(null);

  const createRide = ({ customerId, from, to, fare }) => {
    const otp = "" + Math.floor(1000 + Math.random() * 9000);
    const id = crypto.randomUUID();
    const r = {
      id,
      customerId,
      driverId: null,
      from,
      to,
      fare,
      tip: 0,
      otp,
      status: "REQUESTED",
      createdAt: Date.now(),
    };
    setRide(r);
    return r;
  };

  const acceptRide = (driver) => {
    if (!ride) return;
    const dist = haversine(
      ride.from.lat,
      ride.from.lng,
      driver.location?.lat || 0,
      driver.location?.lng || 0
    );
    if (dist > 10) {
      alert("You are too far (>10 km) to accept this ride.");
    }
    setRide({
      ...ride,
      driverId: driver.id,
      driverName: driver.name,
      status: "CONFIRMED",
    });
  };

  const startRide = (otp) =>
    setRide((r) => (r && r.otp === otp ? { ...r, status: "STARTED" } : r));

  const endRide = () => setRide((r) => (r ? { ...r, status: "COMPLETED" } : r));

  const addTip = (amt) =>
    setRide((r) => (r ? { ...r, tip: (r.tip || 0) + amt } : r));

  const getNearbyDrivers = ({ lat, lng, radiusKm = 100 }) => {
    const drivers = storage.get("drivers", []);
    console.log(drivers);
    return (
      drivers
        // .filter((d) => d.location)
        .map((d) => ({
          ...d,
          dist: haversine(lat, lng, d.location.lat, d.location.lng),
        }))
        // .filter((d) => d.dist <= radiusKm)
        .sort((a, b) => a.dist - b.dist)
    );
  };

  const value = useMemo(
    () => ({
      ride,
      clearRide,
      createRide,
      acceptRide,
      startRide,
      endRide,
      addTip,
      getNearbyDrivers,
    }),
    [ride]
  );

  return <RideContext.Provider value={value}>{children}</RideContext.Provider>;
}

export const useRide = () => useContext(RideContext);
