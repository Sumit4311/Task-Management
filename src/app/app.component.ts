import { Component } from '@angular/core';
import { DUMMY_USERS } from './dummy-users';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  //imports:[UserComponent,NgFor],

})
export class AppComponent {
  users = DUMMY_USERS;
  selectedUserId?: string;

  get selectedUser(){
    return this.users.find((user)=> user.id === this.selectedUserId)!;
  }

  onSelectUser(id: string){
    //console.log('Selected user with id' + id);
    this.selectedUserId = id;
  }

}
