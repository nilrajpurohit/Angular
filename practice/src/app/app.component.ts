import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CustomModule } from '../modules/custom.module';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet, CustomModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'practice';
}
