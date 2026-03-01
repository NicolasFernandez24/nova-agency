import { Component } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero.component';
import { ServicesComponent } from "../../components/services/services.component";
import { ProjectsComponent } from "../../components/projects/projects.component";
import { PacksComponent } from "../../components/packs/packs.component";
import { ContactComponent } from "../../components/contact/contact.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeroComponent, ServicesComponent, ProjectsComponent, PacksComponent, ContactComponent],
  templateUrl: './home.component.html'
})
export class HomeComponent {
  currentYear = new Date().getFullYear();
}
