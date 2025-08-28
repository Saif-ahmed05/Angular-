import { Component, EventEmitter, Input, Output, input,  } from '@angular/core';


@Component({
  selector: 'app-user',
  standalone: true,
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
  


export class UserComponent {

 @Input({required:true}) user!:{
    avatar: string;
    name: string;
    id: string;
  }

  // @Input({required:true} ) avatar!: string;
  // @Input({required:true} ) name!: string;
  // @Input({required:true} ) id!: string;

   @Output() select = new EventEmitter<string>();


   @Input({required:true}) selected!:boolean;





  


    get userimg(){
      return 'assets/users/' + this.user.avatar;

    }

    OnselectUser(id:string){
      return this.select.emit(id);
    

    }

}
