// src/app/services/ai.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { QuizQuestion } from '../models/quiz.model';

@Injectable({
  providedIn: 'root'
})
export class AIService {
  private apiUrl = 'https://api.openai.com/v1/chat/completions';

  constructor(private http: HttpClient) {}

  async analyzeNotes(notes: string[]): Promise<{ masterNote: string, missingTopics: string[] }> {
    const prompt = `
      Combine these student notes into one comprehensive master note.
      Identify missing information and suggest 5 additional topics that should be covered:
      
      ${notes.join('\n\n')}
      
      Format your response as JSON:
      {
        "masterNote": "comprehensive combined notes here",
        "missingTopics": ["topic1", "topic2", "topic3", "topic4", "topic5"]
      }
    `;

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${environment.openai.apiKey}`,
      'Content-Type': 'application/json'
    });

    const body = {
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7
    };

    try {
      const response = await this.http.post<any>(this.apiUrl, body, { headers }).toPromise();
      const content = response.choices[0].message.content;
      return JSON.parse(content);
    } catch (error) {
      console.error('AI Service Error:', error);
      throw error;
    }
  }

  async generateQuiz(masterNote: string): Promise<QuizQuestion[]> {
    const prompt = `
      Create 10 multiple-choice quiz questions based on this study material.
      Format as JSON array:
      [
        {
          "question": "Question text",
          "options": ["A", "B", "C", "D"],
          "correctAnswer": 0,
          "explanation": "Why this is correct"
        }
      ]
      
      Study material: ${masterNote.substring(0, 2000)} // Limit length
    `;

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${environment.openai.apiKey}`,
      'Content-Type': 'application/json'
    });

    const body = {
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.5
    };

    try {
      const response = await this.http.post<any>(this.apiUrl, body, { headers }).toPromise();
      const content = response.choices[0].message.content;
      return JSON.parse(content);
    } catch (error) {
      console.error('AI Quiz Generation Error:', error);
      throw error;
    }
  }
}