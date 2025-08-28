import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { UserComponent } from "./user/user.component";
import { DUMMY_USERS } from './Dummy-user';
import { InfoComponent } from './info/info.component';



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, UserComponent, InfoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class AppComponent {
  Users = DUMMY_USERS;

  selecteduserid = "u1";

  get selectedUser() {
    return this.Users.find((user) => user.id === this.selecteduserid);

  }
  userId(id: string) {
    this.selecteduserid = id;

  }


}
