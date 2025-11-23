import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
  CUSTOM_ELEMENTS_SCHEMA,
} from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-gtqa-usd',
  standalone: true,
  imports: [CommonModule, DecimalPipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: 'GTQaUSD.page.html',
  styleUrls: ['GTQaUSD.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GTQaUSD {
  private readonly CARNET_PLACEHOLDER = '24000205';
  private readonly BASE_TITLE = 'DivisApp';

  readonly tasaConversion = 8;

  quetzalesInput = signal<number | null>(null);

  pageTitle = computed(() => `${this.BASE_TITLE} ${this.CARNET_PLACEHOLDER}`);

  dolaresOutput = computed(() => {
    const q = this.quetzalesInput();
    if (q === null || isNaN(q) || q <= 0) return 0;
    return q / this.tasaConversion;
  });

  onQuetzalesChange(event: any): void {
    const raw = event.detail?.value ?? '';

    if (raw === '') {
      this.quetzalesInput.set(null);
      return;
    }

    const parsed = parseFloat(raw);
    this.quetzalesInput.set(!isNaN(parsed) && parsed >= 0 ? parsed : null);
  }
}
