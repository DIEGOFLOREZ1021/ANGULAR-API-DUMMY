import { Component,signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ShellComponent } from "./layout/shell/shell";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ShellComponent],
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('diego_dummy_api');
}
