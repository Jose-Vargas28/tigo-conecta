import { Injectable } from '@angular/core';
import { createClient } from '@supabase/supabase-js';

@Injectable({ providedIn: 'root' })
export class ChatService {
  private supabase = createClient('https://YOUR_PROJECT.supabase.co', 'YOUR_ANON_KEY');

  async sendMessage(conversationId: string, senderId: string, message: string) {
    const { data, error } = await this.supabase.from('mensajes_chat').insert({
      conversation_id: conversationId,
      sender_id: senderId,
      message
    });
    if (error) throw error;
    return data;
  }

  subscribeToMessages(callback: (payload: any) => void) {
    this.supabase.channel('mensajes_chat')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'mensajes_chat' }, payload => {
        callback(payload);
      })
      .subscribe();
  }
}