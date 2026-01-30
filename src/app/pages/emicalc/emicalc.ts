import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-emicalc',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './emicalc.html',
  styleUrl: './emicalc.css',
})
export class EMIcalc {

  loanAmount:number=0;
  interestRate: number=0;
  duration: number=0;

  emi: number=0;

  calculateEMI() {
    if (!this.loanAmount || !this.interestRate || !this.duration) {
      alert('Please fill all fields');
      return;
    }

    const P = this.loanAmount;
    const R = this.interestRate/12/100;
    const N = this.duration*12;

    this.emi =
      (P*R*Math.pow(1+R,N))/(Math.pow(1+R,N)-1);
  }
}
