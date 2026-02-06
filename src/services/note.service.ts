// src/app/services/note.service.ts
import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { AngularFireStorage } from '@angular/fire/compat/storage';
import { Note, NoteType } from '../models/note.model';
import { finalize } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class NoteService {
  constructor(
    private firestore: AngularFirestore,
    private storage: AngularFireStorage
  ) {}

  async uploadNoteImage(imageData: string, groupId: string): Promise<string> {
    const fileName = `notes/${groupId}/${Date.now()}.jpg`;
    const storageRef = this.storage.ref(fileName);
    
    // Convert base64 to blob
    const blob = this.dataURLtoBlob(imageData);
    
    // Upload to Firebase Storage
    const task = storageRef.put(blob);
    
    return new Promise((resolve, reject) => {
      task.snapshotChanges().pipe(
        finalize(async () => {
          const downloadURL = await storageRef.getDownloadURL().toPromise();
          resolve(downloadURL);
        })
      ).subscribe();
    });
  }

  async saveNote(note: Partial<Note>): Promise<string> {
    const noteRef = await this.firestore.collection('notes').add({
      ...note,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    return noteRef.id;
  }

  getNotesByGroup(groupId: string) {
    return this.firestore.collection<Note>('notes', ref =>
      ref.where('groupId', '==', groupId)
         .orderBy('createdAt', 'desc')
    ).valueChanges({ idField: 'id' });
  }

  private dataURLtoBlob(dataurl: string): Blob {
    const arr = dataurl.split(',');
    const mime = arr[0].match(/:(.*?);/)![1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    
    return new Blob([u8arr], { type: mime });
  }
}