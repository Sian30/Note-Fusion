import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoteUploadPage } from './note-upload.page';

describe('NoteUploadPage', () => {
  let component: NoteUploadPage;
  let fixture: ComponentFixture<NoteUploadPage>;

  beforeEach(async () => {
    fixture = TestBed.createComponent(NoteUploadPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
