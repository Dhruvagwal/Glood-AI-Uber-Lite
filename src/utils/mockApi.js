import { storage } from "./storage";

export function updateDriverOnline(driverId, online){
  const drivers = storage.get("drivers", []);
  storage.set("drivers", drivers.map(d => d.id===driverId ? {...d, online} : d));
}

export function updateDriverLocation(driverId, location){
  const drivers = storage.get("drivers", []);
  storage.set("drivers", drivers.map(d => d.id===driverId ? {...d, location} : d));
}

export function pay(customerId, driverId, amount){
  const customers = storage.get("customers", []);
  const drivers = storage.get("drivers", []);
  const c = customers.find(c=>c.id===customerId);
  const d = drivers.find(d=>d.id===driverId);
  if(!c || !d) return false;
  if((c.wallet??0) < amount) throw new Error("Insufficient wallet");
  c.wallet -= amount;
  d.wallet = (d.wallet ?? 0) + amount;
  storage.set("customers", customers.map(x=>x.id===c.id?c:x));
  storage.set("drivers", drivers.map(x=>x.id===d.id?d:x));
  return true;
}
