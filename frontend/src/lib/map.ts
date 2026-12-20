/** Map tiles shared by the panel's maps. */

// Esri's dark grey canvas needs no key. Place names sit on a separate layer
// so they can be drawn above anything laid over the base map.
const ESRI = "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas";
export const BASE_TILES = `${ESRI}/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}`;
export const LABEL_TILES = `${ESRI}/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}`;
export const BASE_ATTRIBUTION = "Map &copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors";
