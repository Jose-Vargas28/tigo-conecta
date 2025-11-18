import { Component, OnInit } from '@angular/core';
import { ChatService } from '../../core/services/chat';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.page.html',
  styleUrls: ['./chat.page.scss']
})
export class ChatPage implements OnInit {
  messages: any[] = [];
  newMessage = '';

  constructor(private chatService: ChatService) {}

  ngOnInit() {
    this.chatService.subscribeToMessages(payload => {
      this.messages.push(payload.new);
    });
  }

  async sendMessage() {
    if (this.newMessage.trim()) {
      await this.chatService.sendMessage('conversation1', 'user1', this.newMessage);
      this.newMessage = '';
    }
  }
}