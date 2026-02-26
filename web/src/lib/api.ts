// Strapi API configuration
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN || "";

import { mockArticles, mockHomepage, mockAbout } from "./mock-data";

interface StrapiResponse<T> {
  data: T;
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

async function fetchAPI<T>(path: string, options: RequestInit = {}): Promise<T | null> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (STRAPI_TOKEN) {
    headers["Authorization"] = `Bearer ${STRAPI_TOKEN}`;
  }

  try {
    const res = await fetch(`${STRAPI_URL}/api${path}`, {
      headers,
      ...options,
    });

    if (!res.ok) {
      console.error(`Strapi API error: ${res.status} ${res.statusText}`);
      return null;
    }

    const json: StrapiResponse<T> = await res.json();
    return json.data;
  } catch {
    console.error("Failed to fetch from Strapi. Using mock data.");
    return null;
  }
}

// ----- Types -----

export interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  publishedAt: string;
  readTime?: string;
  category?: string;
}

export interface Homepage {
  heroTitle: string;
  heroSubtitle: string;
  heroImage?: string;
}

export interface About {
  name: string;
  bio: string;
  profilePhoto?: string;
  skills: string[];
}

// ----- API Functions -----

export async function getHomepage(): Promise<Homepage> {
  const data = await fetchAPI<Homepage>("/homepage?populate=*");
  return data || mockHomepage;
}

export async function getAbout(): Promise<About> {
  const data = await fetchAPI<About>("/about?populate=*");
  return data || mockAbout;
}

export async function getArticles(): Promise<Article[]> {
  const data = await fetchAPI<Article[]>(
    "/articles?populate=*&sort=publishedAt:desc"
  );
  return data || mockArticles;
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const data = await fetchAPI<Article[]>(
    `/articles?filters[slug][$eq]=${slug}&populate=*`
  );
  if (data && data.length > 0) return data[0];
  return mockArticles.find((a) => a.slug === slug) || null;
}
