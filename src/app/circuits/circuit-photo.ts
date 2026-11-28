import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

@Component({
  selector: 'sendas-circuit-photo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (!failed()) {
      <figure class="circuit-photo">
        <div class="circuit-photo-media">
          <img
            src="images/casa-dorada.jpg"
            alt="Fachada de la Casa Dorada de Tarija en la esquina de Ingavi y General Trigo"
            width="1400"
            height="848"
            (error)="failed.set(true)"
          >
          @if (label()) {
            <span class="circuit-photo-label">{{ label() }}</span>
          }
        </div>
        <figcaption>
          Foto:
          <a href="https://commons.wikimedia.org/wiki/File:CasaDorada.jpg">Russland345</a>
          · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · adaptada al encuadre
        </figcaption>
      </figure>
    }
  `,
})
export class CircuitPhoto {
  readonly label = input('');
  protected readonly failed = signal(false);
}
