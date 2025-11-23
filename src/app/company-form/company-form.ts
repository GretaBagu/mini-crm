import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormArray } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-company-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './company-form.html',
  styleUrls: ['./company-form.css']
})
export class CompanyFormComponent {
  form: FormGroup;
  showContactForm = false;

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.form = this.fb.group({
      companyName: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(30)
      ]],
      companyCode: ['', [
        Validators.pattern('^[0-9]*$')
      ]],
      vatCode: ['', [
        Validators.pattern('^(LT)?[0-9]+$')
      ]],
      address: [''],
      email: ['', [
        Validators.required,
        Validators.email
      ]],
      phone: ['', [
        Validators.pattern('^\\+370\\d{7,9}$')
      ]],
      contacts: this.fb.array([]) // FormArray kontaktams
    });
  }

  get contacts(): FormArray {
    return this.form.get('contacts') as FormArray;
  }

  toggleContactForm(): void {
    this.showContactForm = !this.showContactForm;

    // Jeigu kontaktų sąrašas tuščias, pridedame vieną
    if (this.showContactForm && this.contacts.length === 0) {
      this.addContact();
    }
  }

  addContact(): void {
    const contactGroup = this.fb.group({
      contactName: [''],
      contactSurname: [''],
      contactPosition: [''],
      contactPhone: ['']
    });

    this.contacts.push(contactGroup);
  }

  removeContact(index: number): void {
    this.contacts.removeAt(index);
  }

  submit(): void {
    console.log('📤 Registracijos bandymas');

    if (this.form.valid) {
      const formData = this.form.value;
      console.log('✅ Form Data:', formData);

      this.router.navigate(['/confirmation'], {
        state: { data: formData }
      }).then(() => {
        console.log(' Naviguota į /confirmation');
      }).catch(err => {
        console.error(' Navigacijos klaida:', err);
      });

    } else {
      console.warn(' Forma neteisinga');
      this.form.markAllAsTouched();
    }
  }
}
