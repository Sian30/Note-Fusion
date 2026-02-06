// src/app/pages/note-upload/note-upload.page.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CameraService } from '../../services/camera.service';
import { NoteService } from '../../services/note.service';
import { GroupService } from '../../services/group.service';
import { LoadingController, ToastController } from '@ionic/angular';
import { Group } from '../../models/group.model';

@Component({
  selector: 'app-note-upload',
  templateUrl: './note-upload.page.html',
  styleUrls: ['./note-upload.page.scss'],
})
export class NoteUploadPage implements OnInit {
  uploadForm: FormGroup;
  uploadType: 'camera' | 'gallery' | 'file' | 'text' = 'text';
  selectedGroup: string = '';
  userGroups: Group[] = [];
  previewImage: string | null = null;
  fileToUpload: File | null = null;

  constructor(
    private fb: FormBuilder,
    private cameraService: CameraService,
    private noteService: NoteService,
    private groupService: GroupService,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController
  ) {
    this.uploadForm = this.fb.group({
      title: ['', Validators.required],
      content: [''],
      groupId: ['', Validators.required]
    });
  }

  async ngOnInit() {
    await this.loadUserGroups();
  }

  async loadUserGroups() {
    // Load user's groups
  }

  async takePhoto() {
    try {
      const photo = await this.cameraService.takePhoto();
      this.previewImage = photo;
      this.uploadType = 'camera';
    } catch (error) {
      this.showError('Failed to take photo');
    }
  }

  async selectFromGallery() {
    try {
      const photo = await this.cameraService.selectFromGallery();
      this.previewImage = photo;
      this.uploadType = 'gallery';
    } catch (error) {
      this.showError('Failed to select image');
    }
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.fileToUpload = file;
      this.uploadType = 'file';
    }
  }

  async uploadNote() {
    if (!this.uploadForm.valid || !this.selectedGroup) {
      this.showError('Please fill all required fields');
      return;
    }

    const loading = await this.loadingCtrl.create({
      message: 'Uploading note...'
    });
    await loading.present();

    try {
      let imageUrl = '';
      
      if (this.previewImage && this.uploadType !== 'text') {
        imageUrl = await this.noteService.uploadNoteImage(
          this.previewImage,
          this.selectedGroup
        );
      }

      const note = {
        ...this.uploadForm.value,
        type: this.uploadType === 'text' ? 'text' : 'handwritten',
        imageUrl: this.previewImage ? imageUrl : undefined,
        userId: '', // Get from auth service
        groupId: this.selectedGroup
      };

      await this.noteService.saveNote(note);
      this.showSuccess('Note uploaded successfully');
      this.resetForm();
    } catch (error) {
      this.showError('Failed to upload note');
    } finally {
      await loading.dismiss();
    }
  }

  resetForm() {
    this.uploadForm.reset();
    this.previewImage = null;
    this.fileToUpload = null;
  }

  async showSuccess(message: string) {
    const toast = await this.toastCtrl.create({
      message: message,
      duration: 3000,
      color: 'success'
    });
    await toast.present();
  }

  async showError(message: string) {
    const toast = await this.toastCtrl.create({
      message: message,
      duration: 3000,
      color: 'danger'
    });
    await toast.present();
  }
}