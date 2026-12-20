import { Component, signal } from '@angular/core';
import { AiService } from '../../service/ai-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Api } from '../../service/api';

@Component({
  selector: 'app-ai-chat',
  imports: [CommonModule, FormsModule],
  templateUrl: './ai-chat.html',
  styleUrl: './ai-chat.scss',
})
export class AiChat {

  prompt: string = '';
  answer = signal('');
  error = signal('');
  isLoading = signal(false);
  constructor( private aiService : AiService , private Api : Api ) {}


  sendPrompt() {

    if(!this.prompt.trim()) {
      this.error.set('Please enter a question.');
      return;
    }

    this.isLoading.set(true);
    this.error.set('');
    this.answer.set('');

    this.aiService.askAI(this.prompt).subscribe({

      next: (response) => {
        this.answer.set(response.answer);
        this.isLoading.set(false);

      },
      error: (err) => {
        this.error.set('Error: ' + err.message);
        this.isLoading.set(false);
      }

    }); 

  }
}
