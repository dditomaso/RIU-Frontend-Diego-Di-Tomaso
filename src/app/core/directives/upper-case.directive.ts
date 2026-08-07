import { Directive, HostListener, inject, ElementRef } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appUpperCase]',
  standalone: true
})
export class UpperCaseDirective {

    private control = inject(NgControl);
    private elementRef = inject(ElementRef);

    @HostListener('input', ['$event'])
    onInput(event: Event) {
        const entrada = this.elementRef.nativeElement as HTMLInputElement;
        const inicioSeleccion = entrada.selectionStart;
        const finSeleccion = entrada.selectionEnd;
        const upperCaseValue = entrada.value.toUpperCase();

        this.elementRef.nativeElement.value = upperCaseValue;
        this.control.control?.setValue(upperCaseValue, { emitEvent: false });

        entrada.setSelectionRange(inicioSeleccion, finSeleccion);
    }
}