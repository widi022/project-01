export const API_BASE = "https://library-backend-production-b9cf.up.railway.app";

export type Role = "ADMIN" | "USER";

export type User = {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  role: Role;
  profilePhoto?: string | null;
};

export type Category = {
  id: number;
  name: string;
};

export type Author = {
  id: number;
  name: string;
  bio?: string | null;
};

export type Review = {
  id: number;
  star: number;
  comment?: string | null;
  createdAt: string;
  user?: Pick<User, "id" | "name">;
  book?: Book;
};

export type Book = {
  id: number;
  title: string;
  description?: string | null;
  isbn?: string;
  publishedYear?: number | null;
  coverImage?: string | null;
  rating?: number;
  reviewCount?: number;
  totalCopies?: number;
  availableCopies?: number;
  borrowCount?: number;
  authorId?: number;
  categoryId?: number;
  author?: Author;
  category?: Category;
  reviews?: Review[];
};

export type Loan = {
  id: number;
  status: "BORROWED" | "RETURNED" | "LATE" | string;
  displayStatus?: string;
  borrowedAt?: string;
  dueAt?: string;
  durationDays?: number;
  book?: Book;
  borrower?: User;
  user?: User;
};

export type Session = {
  token: string;
  user: User;
};

type ApiOptions = RequestInit & {
  token?: string | null;
};

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function api<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (!(options.body instanceof FormData)) headers.set("Content-Type", "application/json");
  if (options.token) headers.set("Authorization", `Bearer ${options.token}`);

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });
  const text = await response.text();
  const payload = text ? JSON.parse(text) : {};

  if (!response.ok || payload.success === false) {
    throw new ApiError(payload.message || `Request failed (${response.status})`, response.status);
  }

  return (payload.data ?? payload) as T;
}

export function qs(params: Record<string, string | number | undefined | null>) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") search.set(key, String(value));
  });
  const value = search.toString();
  return value ? `?${value}` : "";
}

export function formatDate(value?: string | null) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

