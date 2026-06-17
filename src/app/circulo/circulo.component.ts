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
  IonCardContent,
  IonImg
} from '@ionic/angular/standalone';

import { Circulo } from '../modelos/circulo';

@Component({
  selector: 'app-circulo',
  standalone: true,
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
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
    IonCardContent,
    IonImg
  ],
})
export class CirculoComponent {
  radio: number | null = null;
  resultado: number = 0;
  mostrarResultado: boolean = false;
  mensajeError: string = '';

  calcularPerimetro(): void {
    if (this.radio === null || this.radio <= 0) {
      this.mensajeError = 'Debe ingresar un radio mayor que 0.';
      this.mostrarResultado = false;
      return;
    }

    const circulo = new Circulo(this.radio);
    this.resultado = circulo.calcularPerimetro();
    this.mensajeError = '';
    this.mostrarResultado = true;
  }

  limpiarCampos(): void {
    this.radio = null;
    this.resultado = 0;
    this.mostrarResultado = false;
    this.mensajeError = '';
  }
}

