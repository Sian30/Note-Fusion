import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-group-detail',
  templateUrl: 'group-detail.page.html',
  styleUrls: ['group-detail.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton],
})
export class GroupDetailPage {
  constructor() {}
}
