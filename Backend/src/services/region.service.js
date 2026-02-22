const turf = require('@turf/turf');
const { SE1, SE2, SE3, SE4 } = require('../data/elareas');

function getRegionFromCoordinates(lat, lon) {
  // Kontrollera att värden finns
  if (lat == null || lon == null) {
    return null;
  }

  // Skapa en punkt av GPS-koordinaterna
  const point = turf.point([lon, lat]);

  // Kontrollera vilket område punkten ligger i
  if (turf.booleanPointInPolygon(point, SE1)) return "SE1";
  if (turf.booleanPointInPolygon(point, SE2)) return "SE2";
  if (turf.booleanPointInPolygon(point, SE3)) return "SE3";
  if (turf.booleanPointInPolygon(point, SE4)) return "SE4";

  // Om inget matchar
  return "UNKNOWN";
}

module.exports = {
  getRegionFromCoordinates
};
