import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';

@Component({
  selector: 'app-quiz-view',
  templateUrl: 'quiz-view.page.html',
  styleUrls: ['quiz-view.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent],
})
export class QuizViewPage {
  constructor() {}
}
