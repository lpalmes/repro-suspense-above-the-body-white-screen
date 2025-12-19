import { Wine } from '@/types/wine';

const API_BASE_URL = 'https://api.sampleapis.com/wines/reds';

export async function getAllWines(): Promise<Wine[]> {
  const res = await fetch(`${API_BASE_URL}`);

  if (!res.ok) {
    throw new Error('Failed to fetch wines');
  }

  return res.json();
}

export async function getWineById(id: number): Promise<Wine | null> {
  const wines = await getAllWines();
  return wines.find((wine) => wine.id === id) || null;
}

