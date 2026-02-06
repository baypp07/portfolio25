import { Component, OnInit } from '@angular/core';
import { explainerAnimLeft} from '../../route-animations';

@Component({
  selector: 'app-biereacademy',
  templateUrl: './biereacademy.component.html',
  styleUrls: ['./biereacademy.component.css','../projetsGlobaltheme.css'],
  animations: [ explainerAnimLeft ]
})
export class BiereacademyComponent implements OnInit {

  constructor() { }
  imagesProjets = [
    '../assets/images/biereacademy/page-accueil.png',
   
    '../assets/images/biereacademy/ateliers-brassages.png',
    '../assets/images/biereacademy/bar.png',
    '../assets/images/biereacademy/Contact.png',
     /*
    '../assets/images/biereacademy/minotte-contact.png',
    '../assets/images/biereacademy/minotte-pointsdeventes.png',
    */
   

     
  ];
  roles = [
    {icon:'fa-briefcase', 
    name:'Mon rôle ', 
    skill: [
      {0:'Programmeuse web'},
      {1:'co-webdesign'},
      {2:'Responsable de projet web'},]
    },
 

    {icon:'fa-clock-o', 
    name:'Durée', 
    skill: [
        {0:'2 semaine UI design'},
        {1:'1 semaine UX'},
        {2:'3 semaines Coder (+responsive)'},]},
        
        {icon:'fa-cogs', 
        name:'Software utilisés', 
        skill: [
          {0:'Wordpress'},
          {1:'Photoshop'},
          {2:'Illustrator'} ,
          {3:'Elementor'},]},
    
    {icon:'fa-key', 
    name:'Ma contribution essentielle ', 
    skill: [
      {0:'Co-Concept idéalisation e-commerce'},
      {1:'Interaction Design'},
      {2:'Animation Design'},
      {3: 'Coder, tester'},
      {4: 'Déployer web'},
    ]},
  ]; 

  ngOnInit() {
  }

}
