import { useLocation, useNavigate } from "react-router-dom";
import { useRide } from "../context/RideContext.jsx";
import { Button } from "../components/ui/button.jsx";

export default function CustomerConfirm(){
  const { state } = useLocation();
  const nav = useNavigate();
  const { ride, assignDriver } = useRide();

  if(!ride) return <p>No active ride.</p>;

  const driverId = state?.driverId ?? null;

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold">Ask for confirmation</h2>
      <p className="text-sm text-gray-600">Share this OTP with your driver to start the ride once they confirm:</p>
      <div className="text-3xl font-mono">{ride.otp}</div>

      <div className="rounded border bg-white p-3 text-sm">
        <div>Status: <b>{ride.status}</b></div>
        <div>Fare: ₹{ride.fare}</div>
      </div>

      <div className="flex gap-2">
        <Button onClick={()=>{
          if(driverId) assignDriver(driverId);
          else alert("Pick a nearby driver first.");
        }}>
          Request confirmation
        </Button>
        <Button variant="outline" onClick={()=>nav("/customer/nearby")}>Back to nearby</Button>
        <Button variant="outline" onClick={()=>nav("/customer/pay")}>Go to payment</Button>
      </div>
    </div>
  );
}
