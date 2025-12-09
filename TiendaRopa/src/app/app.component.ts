import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';
import { UserService } from './services/user.service';
import { FooterComponent } from "./components/footer/footer.component";
import { NavbarComponent } from "./components/navbar/navbar.component";



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FooterComponent, NavbarComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'TiendaRopa';
  user: any = null;

  constructor(private authService: AuthService, private userService: UserService) { }

  ngOnInit() {
    this.authService.user$.subscribe(u => {
      if (u) {
        this.userService.obtener(this.user.id).subscribe(userData => {
          this.user = userData;
        });
      } else {
        this.user = null;
      }
    });
  }
}
