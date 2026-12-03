export const siteUrl = "https://apexliner.ch";

export const businessInfo = {
  name: "APEX LINER Sàrl",
  displayName: "APEX LINER",
  email: "Contact@apexliner.ch",
  streetAddress: "Allée des Prés du Record 12",
  postalCode: "1040",
  locality: "Échallens",
  region: "Vaud",
  country: "CH",
};

export const nearbyServiceAreas = ["Échallens", "Bussigny", "Crissier", "Renens", "Ecublens", "Lausanne"];

export const localAreaLabel = "Échallens, Bussigny, Crissier, Renens, Ecublens et Lausanne";

export function absoluteUrl(path: string) {
  return `${siteUrl}${path}`;
}

export const mapAddress = `${businessInfo.streetAddress}, ${businessInfo.postalCode} ${businessInfo.locality}, Suisse`;
export const mapSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapAddress)}`;
export const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(mapAddress)}&output=embed`;
