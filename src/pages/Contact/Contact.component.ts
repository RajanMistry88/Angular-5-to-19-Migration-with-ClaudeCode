import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-Contact',
  templateUrl: './Contact.component.html',
  styleUrls: ['./Contact.component.css']
})
export class ContactComponent {

  constructor(){ 
    console.log('Contact constructor called')
  }
  
  ngOnInit(){
    console.log('Contact OnInit method called')
  }
}