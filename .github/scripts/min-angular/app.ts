/**
 * Compiled by check-min-angular.mjs with `ngc` of the oldest supported Angular, under
 * `strictTemplates`: it must compile cleanly. Use every public directive here, standalone and
 * through the module.
 */
import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import {
  NgForTrackByIdDirective,
  NgForTrackByIndexDirective,
  NgForTrackByPropertyBaseDirective,
  NgForTrackByPropertyDirective,
  NgForTrackByPropertyModule,
} from 'ng-for-track-by-property';

interface Item {
  id: number;
  name: string;
}

@Component({
  selector: 'app-standalone',
  standalone: true,
  imports: [
    NgFor,
    NgForTrackByPropertyDirective,
    NgForTrackByIndexDirective,
    NgForTrackByPropertyBaseDirective,
    NgForTrackByIdDirective,
  ],
  template: `
    <li *ngFor="let item of list; trackByProperty: 'id'">{{ item.name.length }}</li>
    <li *ngFor="let item of list; trackByProperty: 'name'">{{ item.id.toFixed() }}</li>
    <li *ngFor="let item of list; trackByIndex">{{ item.name }}</li>
    <li *ngFor="let item of list; trackById">{{ item.name }}</li>
    <li *ngFor="let code of codes; trackById">{{ code.id.toUpperCase() }}</li>
  `,
})
export class StandaloneComponent {
  list: Item[] = [{ id: 1, name: 'one' }];
  codes = [{ id: 'a' }];
}

@Component({
  selector: 'app-module',
  standalone: true,
  imports: [NgFor, NgForTrackByPropertyModule],
  template: `
    <li *ngFor="let item of list; trackByProperty: 'id'">{{ item.name }}</li>
    <li *ngFor="let item of list; trackByIndex">{{ item.name }}</li>
    <li *ngFor="let item of list; trackById">{{ item.name }}</li>
  `,
})
export class ModuleComponent {
  list: Item[] = [{ id: 1, name: 'one' }];
}

// the base class is public too
export type Base = NgForTrackByPropertyBaseDirective<Item>;
