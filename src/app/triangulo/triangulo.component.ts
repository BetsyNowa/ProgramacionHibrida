import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonText,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-triangulo',
  standalone: true,
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  imports: [
    FormsModule,
    NgIf,
    RouterLink,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonText,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent
  ],
})
export class TrianguloComponent {
  lado1: number | null = null;
  lado2: number | null = null;
  lado3: number | null = null;
  resultado: number = 0;
  mostrarResultado: boolean = false;
  mensajeError: string = '';

  calcularPerimetro(): void {
    const l1 = Number(this.lado1);
    const l2 = Number(this.lado2);
    const l3 = Number(this.lado3);

    if (!l1 || !l2 || !l3 || l1 <= 0 || l2 <= 0 || l3 <= 0) {
      this.mensajeError = 'Debe ingresar tres lados mayores que 0.';
      this.mostrarResultado = false;
      return;
    }

    this.resultado = l1 + l2 + l3;
    this.mensajeError = '';
    this.mostrarResultado = true;
  }

  limpiarCampos(): void {
    this.lado1 = null;
    this.lado2 = null;
    this.lado3 = null;
    this.resultado = 0;
    this.mostrarResultado = false;
    this.mensajeError = '';
  }
}
