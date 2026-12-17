export interface ZoneRequest {
  name: string;
  location: string;
  pincode: string;
  description?: string;
  latitude: number;
  longitude: number;
}

export interface ZoneResponse {
  id: number;
  name: string;
  location: string;
  pincode: string;
  description: string | null;
  latitude: number;
  longitude: number;
  status: "ACTIVE" | "DEACTIVATED";
}
