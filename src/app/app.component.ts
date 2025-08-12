import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  firstname = "Sravani";
  sravaniLocation = "";
  getLocation(value:any){
    
    console.log("Trigger from child");
    console.log(value);
    this.sravaniLocation = value;
  }
}
