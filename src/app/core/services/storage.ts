import { Injectable } from '@angular/core';
import { createClient } from '@supabase/supabase-js';

@Injectable({ providedIn: 'root' })
export class StorageService {
  private supabase = createClient('https://YOUR_PROJECT.supabase.co', 'YOUR_ANON_KEY');

  async uploadImage(file: File, fileName: string): Promise<string> {
    const { data, error } = await this.supabase.storage.from('planes-imagenes').upload(fileName, file);
    if (error) throw error;
    return `https://YOUR_PROJECT.supabase.co/storage/v1/object/public/planes-imagenes/${fileName}`;
  }
}