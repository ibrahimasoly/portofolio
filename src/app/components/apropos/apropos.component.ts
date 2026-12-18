import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-apropos',
    imports: [RouterLink],
    templateUrl: './apropos.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './apropos.component.css'
})
export class AproposComponent {

}
