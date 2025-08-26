import { useEffect, useState } from "react";
import { Button } from "./ui/button.jsx";
import { updateDriverOnline, updateDriverLocation } from "../utils/mockApi.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function LocationShareToggle(){
  const { user } = useAuth();
  const [enabled, setEnabled] = useState(false);

  useEffect(()=>{
    let watchId = null;
    if(enabled && user?.role==="driver" && "geolocation" in navigator){
      updateDriverOnline(user.id, true);
      watchId = navigator.geolocation.watchPosition((pos)=>{
        const { latitude:lat, longitude:lng } = pos.coords;
        updateDriverLocation(user.id, { lat, lng, at: Date.now() });
      });
    }
    return ()=>{
      if(watchId) navigator.geolocation.clearWatch(watchId);
      if(user?.role==="driver") updateDriverOnline(user.id, false);
    };
  }, [enabled, user]);

  return (
    <div className="flex items-center gap-2">
      <Button variant={enabled?"default":"outline"} onClick={()=>setEnabled(v=>!v)}>
        {enabled ? "Sharing location" : "Share location"}
      </Button>
      <span className="text-xs text-gray-500">Drivers: toggle to go online/offline.</span>
    </div>
  );
}
