export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  vendor: Vendor;
  category: string;
}

export interface Vendor {
  id: string;
  name:string;
}
