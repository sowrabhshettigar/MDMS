import API from "../../../services/http";
import type { ZoneRequest, ZoneResponse } from "../types/zone.types";

export const createZone = (data: ZoneRequest) => API.post("/api/zones", data);

export const getAllZones = () => API.get<ZoneResponse[]>("/api/zones");

export const getZoneById = (id: number) =>
  API.get<ZoneResponse>(`/api/zone/${id}`);

export const updateZone = (id: number, data: ZoneRequest) =>
  API.put<ZoneResponse>(`/api/zones/${id}`, data);

export const deactivateZone = (id: number) =>
  API.patch<ZoneResponse>(`/api/zones/${id}/deactivate`);
