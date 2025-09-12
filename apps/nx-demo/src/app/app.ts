import { Component } from '@angular/core';
// importing the component from the library
import { Hero } from '@acme/ui';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Hero],
  template: `
    <lib-hero
      title="Welcome demo"
      subtitle="Build something amazing today"
      cta="Get Started"
    ></lib-hero>
  `,
})
export class App {}
