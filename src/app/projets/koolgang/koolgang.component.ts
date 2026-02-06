import { Component, OnInit } from '@angular/core';
import { explainerAnimLeft} from '../../route-animations';

@Component({
  selector: 'app-koolgang',
  templateUrl: './koolgang.component.html',
  styleUrls: ['./koolgang.component.css','../projetsGlobaltheme.css'],
  animations: [ explainerAnimLeft ]
})
export class KoolgangComponent implements OnInit {

  constructor() { }
  imagesProjets = [
    '../assets/images/koolgang/Koolgang-projetDetails-page.png',
    '../assets/images/koolgang/Koolgang-accueil-page.png',
    '../assets/images/koolgang/Koolgang-agence-page.png',
    '../assets/images/koolgang/Koolgang-contact-page.png'
  ];

  roles = [
    {icon:'fa-briefcase', 
    name:'Mon rôle ', 
    skill: [
      {0:'Front-end Développeuse '},
    ]},
 

    {icon:'fa-clock-o', 
    name:'Durée', 
    skill: [
        {0:'4 semaines coder'},
        {1:'2 coder responsive'},
        ]},
        
        {icon:'fa-cogs', 
        name:'Software utilisés', 
        skill: [
          {0:'Angular'},
          {3:'Visual studio code'},
          {4:'FileZilla(déployer web)'},
          {2:'AdopeXP'},]},
    
    {icon:'fa-key', 
    name:'Ma contribution essentielle ', 
    skill: [
      {0: 'Coder, tester'},
      {1: 'Déployer web'},
      {2: 'Management projet web'},
    ]},
  ]; 

  ngOnInit() {
  }

}
