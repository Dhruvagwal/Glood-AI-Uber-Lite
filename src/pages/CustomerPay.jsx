import { useState } from "react";
import { useRide } from "../context/RideContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { Button } from "../components/ui/button.jsx";
import { pay } from "../utils/mockApi.js";

export default function CustomerPay(){
  const { ride, addTip, clearRide } = useRide();
  const { user } = useAuth();
  const [tip, setTip] = useState(0);

  if(!ride) return <p>No active ride.</p>;
  const total = ride.fare + (ride.tip || 0) + (Number(tip)||0);

  const handleTip = ()=>{
    const v = Number(tip)||0;
    if(v<0) return;
    addTip(v);
    setTip(0);
  };

  const handlePay = ()=>{
    if(ride.status!=="COMPLETED") { alert("Ride must be completed to pay."); return; }
    try{
      pay(user.id, ride.driverId, total);
      alert(`Paid ₹${total} to driver`);
      clearRide();
    }catch(e){ alert(e.message); }
  };

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold">Payment</h2>
      <div className="rounded border bg-white p-3 text-sm">
        <div>Fare: ₹{ride.fare}</div>
        <div>Tip so far: ₹{ride.tip || 0}</div>
      </div>

      <div className="flex items-center gap-2">
        <input className="h-10 w-28 rounded border px-3" type="number" min="0" value={tip} onChange={e=>setTip(e.target.value)} placeholder="Add tip" />
        <Button onClick={handleTip}>Add tip</Button>
      </div>

      <Button onClick={handlePay}>Pay ₹{total}</Button>
      <p className="text-xs text-gray-500">Note: uses wallet balances saved in localStorage.</p>
    </div>
  );
}
