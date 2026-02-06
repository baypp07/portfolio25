import { Component, OnInit } from '@angular/core';
import { explainerAnimLeft} from '../../route-animations';

@Component({
  selector: 'app-laminotte',
  templateUrl: './laminotte.component.html',
  styleUrls: ['./laminotte.component.css','../projetsGlobaltheme.css'],
  animations: [ explainerAnimLeft ]
})
export class LaminotteComponent implements OnInit {

  constructor() { }

  imagesProjets = [
    '../assets/images/laminotte/minotte-home.png',
    '../assets/images/laminotte/minotte-shop.png',
    '../assets/images/laminotte/minotte-shop-details.png',
    '../assets/images/laminotte/minotte-histoire.png',
    '../assets/images/laminotte/minotte-contact.png',
    '../assets/images/laminotte/minotte-pointsdeventes.png',
   

     
  ];
  roles = [
    {icon:'fa-briefcase', 
    name:'Mon rôle ', 
    skill: [
      {0:'Programmeuse web'},
      {1:'Co-Webdesign'},
      {2:'Responsable de projet web'},]
    },
 

    {icon:'fa-clock-o', 
    name:'Durée', 
    skill: [
        {0:'3 semaine UI design'},
        {1:'1 semaine UX'},
        {2:'4 semaines réalisation e-commerce'},
        {3:'1 semaines responsive site'}]},
        
        {icon:'fa-cogs', 
        name:'Software & Environnement', 
        skill: [
          {0:'Wordpress'},
          {1:'Elementor'} ,
          {2:'Photoshop'} ,
          {3:'Figma'},
          {4:'Visual studio code'},
       ]},
    
    {icon:'fa-key', 
    name:'Ma contribution essentielle ', 
    skill: [
      {0:'Migration serveur'},
      {1:'Management de projet'},
      {2:'Concept idéalisation pour ecommerce'},
      {3:'Interaction Design'},
      {4:'Animation Design'},
      {5: 'Coder, tester'},
      {6: 'Déployer web'},
    ]},
  ]; 
  ngOnInit() {
  }

}
