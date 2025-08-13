import type { Product, Category, User } from "../types";

const API_BASE_URL = "https://api.escuelajs.co/api/v1";

export class ApiError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = "ApiError";
  }
}

async function fetchApi<T>(endpoint: string): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);

    if (!response.ok) {
      throw new ApiError(
        `HTTP error! status: ${response.status}`,
        response.status
      );
    }

    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError("Network error or failed to parse JSON");
  }
}

export const productsApi = {
  getAll: (): Promise<Product[]> => {
    return fetchApi<Product[]>("/products");
  },

  getById: (id: number): Promise<Product> => {
    return fetchApi<Product>(`/products/${id}`);
  },

  getByCategory: (categoryId: number): Promise<Product[]> => {
    return fetchApi<Product[]>(`/categories/${categoryId}/products`);
  },

  search: async (title: string): Promise<Product[]> => {
    const allProducts = await fetchApi<Product[]>("/products");
    return allProducts.filter((product) =>
      product.title.toLowerCase().includes(title.toLowerCase())
    );
  },
};

export const categoriesApi = {
  getAll: (): Promise<Category[]> => {
    return fetchApi<Category[]>("/categories");
  },
};

export const usersApi = {
  getAll: (): Promise<User[]> => {
    return fetchApi<User[]>("/users");
  },

  getById: (id: number): Promise<User> => {
    return fetchApi<User>(`/users/${id}`);
  },
};
