import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-contact',
    imports: [],
    templateUrl: './contact.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './contact.component.css'
})
export class ContactComponent implements OnInit {
  v="boulby9023@gmail.com"
  ngOnInit(): void {
    this.v
  }

}
