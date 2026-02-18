import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-sub2',
  imports: [],
  templateUrl: './sub2.html',
  styleUrl: './sub2.css',
})
export class Sub2 {
  id = input('');
  text = computed(() => `Sub2 with id: ${this.id()}`);

}
