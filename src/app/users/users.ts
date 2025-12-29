import { Component,OnInit,inject } from '@angular/core';
import { Users as UsersService } from '../services/users';

@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users implements OnInit {
  users:any[] = [];
  isLoading = false;
  errorMessage = '';  

  private usersService = inject(UsersService);

  ngOnInit() {
    this.loadUsers();
  }
  loadUsers(){
    this.isLoading = true;
    this.errorMessage = '';


    this.usersService.getUsers().subscribe({
      next: (data) => {
        setTimeout(() => {
          this.users = data;
          this.isLoading = false;
        }, 3000);
      },
      error: () => {
        this.errorMessage = 'שגיאה בטעינת המשתמשים';
        this.isLoading = false;
      }
    });
  }
}
