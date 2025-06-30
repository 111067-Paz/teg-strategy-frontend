import {Component, OnInit} from '@angular/core';
import {RouterLink} from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-reglas',
  templateUrl: './reglas.component.html',
  imports: [
    RouterLink
  ],
  styleUrls: ['reglas.component.css']
})
export class ReglasComponent {
  constructor(private location: Location) { }

  volver(): void {
    this.location.back();
  }

  ngOnInit(): void { }

}
