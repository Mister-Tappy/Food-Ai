import type { GeoPoint } from "../types";

/**
 * Google Maps universal URLs are absolute external links. They work in the
 * browser and are handed to the native Maps app on devices that have it.
 * Keeping them outside React Router prevents GitHub Pages from treating a
 * route as a local static-file path.
 */
export function googleMapsDirections(destination: GeoPoint, origin?: GeoPoint | null): string {
  const params = new URLSearchParams({
    api: "1",
    destination: `${destination.lat},${destination.lng}`,
    travelmode: "driving",
  });
  if (origin) params.set("origin", `${origin.lat},${origin.lng}`);
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

export function googleMapsMealRoute(mealName: string, origin?: GeoPoint | null): string {
  const params = new URLSearchParams({ api: "1", destination: `${mealName} restaurant`, travelmode: "driving" });
  if (origin) params.set("origin", `${origin.lat},${origin.lng}`);
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

export function googleMapsRestaurantRoute(restaurant: { name: string; lat: number; lng: number }, origin?: GeoPoint | null): string {
  const params = new URLSearchParams({
    api: "1",
    destination: `${restaurant.name}, ${restaurant.lat},${restaurant.lng}`,
    travelmode: "driving",
  });
  if (origin) params.set("origin", `${origin.lat},${origin.lng}`);
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}
