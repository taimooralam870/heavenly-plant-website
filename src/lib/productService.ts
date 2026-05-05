import { supabase } from './supabase';
import { Product } from './data';

export const productService = {
  async getAllProducts(): Promise<Product[]> {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('id', { ascending: true });

    if (error) {
      console.error('Error fetching products:', error);
      return [];
    }

    return data.map((p) => ({
      id: p.id,
      slug: p.slug,
      name: p.name,
      botanical: p.botanical,
      price: Number(p.price),
      oldPrice: p.old_price ? Number(p.old_price) : undefined,
      img: p.img,
      description: p.description,
      care: {
        light: p.care_light,
        water: p.care_water,
        difficulty: p.care_difficulty,
      },
      features: p.features || [],
    }));
  },

  async getProductBySlug(slug: string): Promise<Product | null> {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('slug', slug)
      .single();

    if (error || !data) {
      console.error('Error fetching product by slug:', error);
      return null;
    }

    return {
      id: data.id,
      slug: data.slug,
      name: data.name,
      botanical: data.botanical,
      price: Number(data.price),
      oldPrice: data.old_price ? Number(data.old_price) : undefined,
      img: data.img,
      description: data.description,
      care: {
        light: data.care_light,
        water: data.care_water,
        difficulty: data.care_difficulty,
      },
      features: data.features || [],
    };
  }
};
