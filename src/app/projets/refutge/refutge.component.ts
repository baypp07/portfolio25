import { Component, OnInit } from '@angular/core';
import { explainerAnimLeft} from '../../route-animations';

@Component({
  selector: 'app-refutge',
  templateUrl: './refutge.component.html',
  styleUrls: ['./refutge.component.css','../projetsGlobaltheme.css']
})
export class RefutgeComponent implements OnInit {

  constructor() { }

  imagesProjets = [
    '../assets/images/refutge/page-accueil.png',
    '../assets/images/refutge/page-accueil-2.png',
    '../assets/images/refutge/page-reservation.png',
  
     
  ];
  roles = [
    {icon:'fa-briefcase', 
    name:'Mon rôle ', 
    skill: [
      {0:'Programmeuse web'},
      {1:'Responsable de projet web'},
      {2:'co-webdesigner'}]
    },
 

    {icon:'fa-clock-o', 
    name:'Durée', 
    skill: [
        {0: '2 semaines Coder (+responsive)'},
        {1: '1 semaine UI&UX design'},
       
        ]},
        
        {icon:'fa-cogs', 
        name:'Software utilisés', 
        skill: [
          {0:'Wordpress'},
          {1:'Photoshop'},
          {2:'Illustrator'} ,
          {3:'Figma'},
          ]},
    
    {icon:'fa-key', 
    name:'Ma contribution essentielle ', 
    skill: [
      {0:'Coder, tester'},
      {1:'Déployer web'},
      {2:'Management de projet web'},
      {3:'co-concept idéalisation'},
      {4:'Interaction Design'},

    ]},
  ]; 

  ngOnInit() {
  }

}
