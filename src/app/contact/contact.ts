import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  form = { name: '', email: '', message: '' };
  submitted = false;
  loading = false;

  onSubmit() {
    this.loading = true;
    setTimeout(() => {
      this.submitted = true;
      this.loading = false;
      this.form = { name: '', email: '', message: '' };
      setTimeout(() => (this.submitted = false), 5000);
    }, 1200);
  }
}
