import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // IMPORTANTE para *ngIf y *ngFor
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class AppComponent {
  private readonly API_URL = 'http://localhost:5000/';
  
  imageFile: File | null = null;
  prediction: string = "";
  imageName: string = "";
  probs: { [key: string]: number } | null = null;

  constructor(private http: HttpClient) {}

  handleFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.imageFile = file;
      this.prediction = "";
      this.imageName = "";
      this.probs = null;
    }
  }

  handleSubmit() {
    if (!this.imageFile) return;

    const formData = new FormData();
    formData.append('image', this.imageFile);

    this.http.post<any>(`${this.API_URL}/api/clasificar`, formData)
      .subscribe({
        next: (data) => {
          this.prediction = data.prediction;
          this.imageName = data.image_name;
          this.probs = data.probs;
        },
        error: (err) => {
          alert("Error al clasificar la imagen");
          console.error(err);
        }
      });
  }

  get imageUrl(): string {
    return this.imageName ? `${this.API_URL}/uploads/${this.imageName}` : "";
  }

  get graphUrl(): string {
    return this.imageName 
      ? `${this.API_URL}/uploads/probabilidades.png?t=${new Date().getTime()}` 
      : "";
  }

  // Helper para iterar el objeto probs en el HTML
  get objectKeys() {
    return this.probs ? Object.entries(this.probs) : [];
  }
}
