/**
 * Compiled by check-min-angular.mjs with `ngc` of the oldest supported Angular, under
 * `strictTemplates`: every template line that ends with an `expect-error` HTML comment must be
 * reported, and nothing else. It proves that the template type checker still sees the item type
 * of `ngFor` in the directives. Kept out of Prettier: it would move the comments to a line of
 * their own.
 */
import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { NgForTrackByPropertyModule } from 'ng-for-track-by-property';

interface Item {
  id: number;
  name: string;
}

@Component({
  selector: 'app-type-errors',
  standalone: true,
  imports: [NgFor, NgForTrackByPropertyModule],
  template: `
    <li *ngFor="let item of list; trackByProperty: 'code'">{{ item.name }}</li> <!-- expect-error -->
    <li *ngFor="let item of names; trackById">{{ item }}</li> <!-- expect-error -->
    <li *ngFor="let item of list; trackById">{{ item.id.toUpperCase() }}</li> <!-- expect-error -->
  `,
})
export class TypeErrorsComponent {
  list: Item[] = [{ id: 1, name: 'one' }];
  names = ['one'];
}
