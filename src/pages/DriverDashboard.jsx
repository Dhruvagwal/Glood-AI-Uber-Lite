// src/pages/DriverDashboard.jsx
import { useState, useEffect } from "react";
import { useRide } from "../context/RideContext.jsx";
import { Button } from "../components/ui/Button.jsx";
import LocationShareToggle from "../components/LocationShareToggle.jsx";

export default function DriverDashboard() {
  const { ride, acceptRide, startRide, endRide } = useRide();
  const [driverName, setDriverName] = useState("");
  const [otp, setOtp] = useState("");

  // load name from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("driverName");
    if (saved) setDriverName(saved);
  }, []);

  const handleSaveName = () => {
    if (!driverName.trim()) {
      alert("Please enter a name to continue");
      return;
    }
    localStorage.setItem("driverName", driverName);
    alert(`Welcome, ${driverName}!`);
  };

  const handleAccept = () => {
    try {
      acceptRide({
        id: "driver-" + driverName,
        name: driverName,
        location: JSON.parse(localStorage.getItem("driverLocation") || "{}"),
      });
    } catch (e) {
      alert(e.message);
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-md border bg-white p-4">
        <h2 className="mb-2 text-lg font-semibold">Driver Dashboard</h2>

        {!driverName && (
          <div className="space-y-2">
            <input
              className="h-10 w-full rounded border px-3"
              placeholder="Enter your name"
              value={driverName}
              onChange={(e) => setDriverName(e.target.value)}
            />
            <Button onClick={handleSaveName}>Save Name</Button>
          </div>
        )}

        {driverName && (
          <p className="text-sm text-gray-600">Hello, <b>{driverName}</b></p>
        )}
      </div>

      {driverName && <LocationShareToggle />}

      {ride && driverName && (
        <div className="rounded-md border bg-white p-4">
          <h3 className="mb-2 text-md font-semibold">Active Ride</h3>
          <div className="text-sm">
            <div>Status: <b>{ride.status}</b></div>
            <div>From: {ride.from?.label}</div>
            <div>To: {ride.to?.label}</div>
            <div>Fare: ₹{ride.fare} {ride.tip ? `(Tip: ₹${ride.tip})` : ""}</div>
          </div>

          {ride.status === "REQUESTED" && (
            <Button className="mt-2" onClick={handleAccept}>Accept Ride</Button>
          )}

          {ride.status === "CONFIRMED" && ride.driverName === driverName && (
            <div className="mt-2 flex items-center gap-2">
              <input
                className="h-10 w-28 rounded border px-3"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
              <Button
                onClick={() => {
                  if (otp === ride.otp) {
                    startRide(otp);
                  } else alert("Invalid OTP");
                }}
              >
                Start ride
              </Button>
            </div>
          )}

          {ride.status === "STARTED" && ride.driverName === driverName && (
            <Button className="mt-2" onClick={endRide}>End ride</Button>
          )}
        </div>
      )}
    </div>
  );
}
