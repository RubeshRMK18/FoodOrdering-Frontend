export interface FoodResponseDto {
  id: number;
  name: string;
  category: string;
  price: number;
  imageUrl: string;
}

export interface FoodCreateDto {
  name: string;
  category: string;
  price: number;
  imageUrl: string;
}

export interface FoodUpdateDto {
  id: number;
  name: string;
  category: string;
  price: number;
  imageUrl: string;
  isAvailable: boolean;
}