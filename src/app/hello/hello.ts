import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-hello',
  styleUrl: './hello.scss',
  templateUrl: './hello.html',
})
export class Hello {
  protected title = "Welcome to Modern Angular";

  protected isDisabled = false;

  protected onclick() : void {
    console.log("Buttom clicked");
    this.isDisabled = !this.isDisabled
  }
}
