import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html'
})
export class ProjectsComponent {

  selectedImage: string | null = null;
selectedImages: string[] = [];
selectedIndex: number = 0;
reservasImages = [
  'assets/reserva1.jpg',
  'assets/reserva2.jpg',
  'assets/reserva3.jpg',
  'assets/reserva4.jpg'
];

ecommerceImages = [
  'assets/ecommerce1.jpg',
  'assets/ecommerce2.jpg',
  'assets/ecommerce3.jpg',
  'assets/ecommerce4.jpg'
];

brandingImages = [
  'assets/branding1.jpg',
  'assets/branding2.jpg',
  'assets/branding3.jpg',
  'assets/branding4.jpg'
];
openGallery(images: string[], index: number) {
  this.selectedImages = images;
  this.selectedIndex = index;
}

closeImage() {
  this.selectedImages = [];
}

nextImage() {
  this.selectedIndex =
    (this.selectedIndex + 1) % this.selectedImages.length;
}

prevImage() {
  this.selectedIndex =
    (this.selectedIndex - 1 + this.selectedImages.length) %
    this.selectedImages.length;
}
  openImage(img: string) {
    this.selectedImage = img;
  }

 

}