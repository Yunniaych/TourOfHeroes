import { Component, inject } from '@angular/core';
import { MessagesService } from '../messages-service';

@Component({
  selector: 'app-messages',
  imports: [],
  templateUrl: './messages.html',
  styleUrl: './messages.css'
})
export class Messages {
  messageService = inject(MessagesService);
}
