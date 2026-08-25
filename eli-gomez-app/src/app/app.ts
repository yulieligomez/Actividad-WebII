import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('eli-gomez-app');
  nombre: string = `Elisabet`
  edad: number = 17
  ciudad: string = `Cipolletti`
  activo: boolean = true
  color: string = `gray`
  estaDestacado: boolean = false;

  toggleDestacado(): void {
    this.estaDestacado = !this.estaDestacado
  }
  
  boton() {
    this.activo = !this.activo
  }


}
