export interface RawgGame {
  id: number;
  name: string;
  slug: string;
  description?: string;
  description_raw?: string;
  background_image: string | null;
  released: string | null;
  rating: number;
}