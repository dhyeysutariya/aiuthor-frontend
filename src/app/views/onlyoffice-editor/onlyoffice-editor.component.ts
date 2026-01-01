import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';

declare const DocsAPI: any;

@Component({
  selector: 'app-onlyoffice-editor',
  standalone: true,
  imports: [CommonModule],
  template: `<div id="editor"></div>`,
  styles: [
    `
      :host {
        /* Make the component itself fill the entire viewport */
        display: block;
        position: fixed;     /* or absolute if inside another positioned container */
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        margin: 0;
        padding: 0;
        overflow: hidden;
        background: #fff;    /* optional: clean background */
      }

      #editor {
        /* Ensure the div that ONLYOFFICE uses fills the component completely */
        width: 100%;
        height: 100%;
      }
    `
  ]
})
export class OnlyOfficeEditorComponent implements OnInit, OnDestroy {
  editor: any;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    // Fetch OnlyOffice config from backend
    this.http.get<any>(`http://localhost:8000/api/documents/onlyoffice/config/${id}/`, { withCredentials: true })
      .subscribe(cfg => {

        // OnlyOffice expects document + token
        const editorConfig = {
          document: {
            ...cfg.document,
          },
          token: cfg.token,
          documentType: cfg.documentType,
          editorConfig: cfg.editorConfig
        };

        // @ts-ignore
        this.editor = new DocsAPI.DocEditor("editor", editorConfig);
      });
  }

  ngOnDestroy() {
    if (this.editor && this.editor.destroy) {
      this.editor.destroy();
    }
  }
}