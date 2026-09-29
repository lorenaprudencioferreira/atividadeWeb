export interface Book {
  id: number;
  title: string;
  author: string;
  pages?: number;
  available?: boolean;
  created_at?: string;
}

export interface BookFilters {
  title?: string;
  available?: boolean;
}

export interface CreateBookDTO {
  title: string;
  author: string;
  pages?: number;
  available?: boolean;
}