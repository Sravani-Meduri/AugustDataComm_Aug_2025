import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.css']
})
export class ChildComponent {
  @Input('catchInput') username:string
  @Output('PostLocationEmitter') LocationEmitter = new EventEmitter<string>

  eventPositionLocation(){
    this.LocationEmitter.emit("Bangalore");

  }
eventClickMe(){
  //this.username = this.username + "updated";
  this.username = "Rohith" 
}
}
