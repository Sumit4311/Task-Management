import { Component, Input, Output, EventEmitter } from "@angular/core";
import { NgIf } from "@angular/common";  // <-- import NgIf
import { User } from "./user.model";
import {CardComponent} from '../shared/card/card.component';  

@Component({
  selector: 'user-component',
 // standalone: true,
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css'],
 // imports: [NgIf],   // <-- add it here
})
export class UserComponent {
  @Input() user?: User;
  @Input() selected?: boolean
  @Output() select = new EventEmitter<string>();

  get imagePath() {
    return 'assets/users/' + this.user?.avatar;
  }

  onSelectUser() {
    if (this.user) {
      this.select.emit(this.user.id);
    }
  }
}
