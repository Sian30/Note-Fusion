import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-group-list',
  templateUrl: 'group-list.page.html',
  styleUrls: ['group-list.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButton],
})
export class GroupListPage {
  groups: any[] = []; // Placeholder for groups data

  constructor() {}

  viewGroup(group: any) {
    // Implement view group logic here
    console.log('Viewing group:', group);
  }
}
