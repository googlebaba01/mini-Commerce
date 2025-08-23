import { Product } from "@/hooks/useCart"

const BASE_URL = "https://fakestoreapi.com"

export const api = {
  // Products
  async getAllProducts(): Promise<Product[]> {
    const response = await fetch(`${BASE_URL}/products`)
    if (!response.ok) throw new Error("Failed to fetch products")
    return response.json()
  },

  async getProduct(id: number): Promise<Product> {
    const response = await fetch(`${BASE_URL}/products/${id}`)
    if (!response.ok) throw new Error("Failed to fetch product")
    return response.json()
  },

  async getCategories(): Promise<string[]> {
    const response = await fetch(`${BASE_URL}/products/categories`)
    if (!response.ok) throw new Error("Failed to fetch categories")
    return response.json()
  },

  async getProductsByCategory(category: string): Promise<Product[]> {
    const response = await fetch(`${BASE_URL}/products/category/${category}`)
    if (!response.ok) throw new Error("Failed to fetch products by category")
    return response.json()
  },

  // Carts
  async getAllCarts() {
    const response = await fetch(`${BASE_URL}/carts`)
    if (!response.ok) throw new Error("Failed to fetch carts")
    return response.json()
  },

  async createCart(cart: any) {
    const response = await fetch(`${BASE_URL}/carts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(cart),
    })
    if (!response.ok) throw new Error("Failed to create cart")
    return response.json()
  },

  // Users
  async getAllUsers() {
    const response = await fetch(`${BASE_URL}/users`)
    if (!response.ok) throw new Error("Failed to fetch users")
    return response.json()
  },

  async login(credentials: { username: string; password: string }) {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    })
    if (!response.ok) throw new Error("Failed to login")
    return response.json()
  },
}