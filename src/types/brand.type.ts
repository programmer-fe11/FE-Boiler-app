export interface FetchResponse<T> {
  totalRecords: number;
  data: T[];
}

export interface BrandApiResponse {
  status: number;
  message: string;
  data: Brand;
}

export interface Brand {
  _id: string;
  key: number;
  name: string;
  updatedAt: string;
  models: Model[];
  totalAssets: number;
  category: Category[];
}

export interface Model {
  _id: string;
  name: string;
  key: number;
}

export interface Category {
  _id: string;
  name: string;
  key: number;
}
