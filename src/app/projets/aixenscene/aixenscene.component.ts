import { Component, OnInit } from '@angular/core';
import { explainerAnimLeft} from '../../route-animations';

@Component({
  selector: 'app-aixenscene',
  templateUrl: './aixenscene.component.html',
  styleUrls: ['./aixenscene.component.css','../projetsGlobaltheme.css'],
  animations: [ explainerAnimLeft ]
})
export class AixensceneComponent implements OnInit {

  constructor() { }

  imagesProjets = [
    '../assets/images/aixenscene/page-accueil.png',
    '../assets/images/aixenscene/page-lineup.png',
    '../assets/images/aixenscene/page-billetterie.png',
    '../assets/images/aixenscene/page-contact.png',
  
     
  ];
  roles = [
    {icon:'fa-briefcase', 
    name:'Mon rôle ', 
    skill: [

      {0:'Programmeuse web'},
      {1:'Responsable de projet web'},]
    },
 

    {icon:'fa-clock-o', 
    name:'Durée', 
    skill: [
      
        {0: '2 semaines Coder (+responsive)'},]},
        
        {icon:'fa-cogs', 
        name:'Software utilisés', 
        skill: [
          {0:' Wordpress'},
          {1:'Elementor'} ,
          ]},
    
    {icon:'fa-key', 
    name:'Ma contribution essentielle ', 
    skill: [
      {0: 'Coder, tester'},
      {1: 'Déployer web'},
    ]},
  ]; 

  ngOnInit() {
  }

}
