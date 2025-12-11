
//Haversine function
export function distance(lat1, long1, lat2, long2 ) {
    const R = 6371;
    const dlat = (lat2-lat1)*Math.PI/180;
    const dlong = (long2-long1)*Math.PI/180;

    const a =  Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180) * Math.cos(lat2*Math.PI/180) * Math.sin(dLon/2)**2;

    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}