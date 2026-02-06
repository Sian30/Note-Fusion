// src/app/pages/dashboard/dashboard.page.ts
import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { GroupService } from '../../services/group.service';
import { Group } from '../../models/group.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
})
export class DashboardPage implements OnInit {
  userGroups: Group[] = [];
  userName: string = '';

  constructor(
    private authService: AuthService,
    private groupService: GroupService
  ) {}

  async ngOnInit() {
    await this.loadUserGroups();
  }

  async loadUserGroups() {
    const userId = this.authService.getCurrentUserId();
    if (userId) {
      this.groupService.getUserGroups(userId).subscribe(groups => {
        this.userGroups = groups;
      });
    }
  }

  async createGroup() {
    // Implement create group modal
  }

  async joinGroup() {
    // Implement join group functionality
  }
}