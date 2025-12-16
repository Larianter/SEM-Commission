import strict from "assert/strict";

export interface CreatePriceReportBody {
  barcodeType: string;
  gtin: number;
  price: number;
  latitude: number;
  longitude: number;
}

export interface FindNearbyRequest {
  gtin: number;
  price: number;
  latitude: number;
  longitude: number;
  radiusKm: number;
}

export interface CreatePriceReportResponse {
  id?: number;
  error?: string;
}

export interface NearbyPriceResult {
  price: number;
  store: string;
  distanceKm: number;
  label: 'very inexpensive' | 'inexpensive' | 'average' | 'expensive' | 'very expensive';
}

export interface FindNearbyResponse {
  results: NearbyPriceResult[];
}