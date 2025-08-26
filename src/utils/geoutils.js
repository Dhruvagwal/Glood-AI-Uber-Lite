const R = 6371; // km
export function haversine(lat1, lon1, lat2, lon2){
  const toRad = d => d*Math.PI/180;
  const dLat = toRad(lat2-lat1);
  const dLon = toRad(lon2-lon1);
  const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLon/2)**2;
  return 2*R*Math.asin(Math.sqrt(a));
}
export function estimateFareKm(distanceKm){
  // very crude: base ₹50 + ₹15/km
  return Math.round(50 + 15*distanceKm);
}
``