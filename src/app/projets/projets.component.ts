import { Component, OnInit } from '@angular/core';
import { fader } from '../route-animations';
@Component({
  selector: 'app-projets',
  templateUrl: './projets.component.html',
  styleUrls: ['./projets.component.css','../globaltheme.css'],
  animations: [ fader]
})

export class ProjetsComponent implements OnInit {
  showText = false;

  constructor() { }


  orprojects = [
    {
      id:"1",  
      image:'./assets/images/koolgang/koolgang.jpg',
      title:'FULLSTACK ANGULAR ',
      name:'Koolgang',
      text:'',
      lien:'/projets/koolgang' 
    },
    {
      id:"2",  
      image:'./assets/images/laminotte/laminotte.jpg',
      title:'E-COMMERCE WORDPRESS ',
      name:'La Minotte bière artisanale Marseille',
      text:"",
      lien:'/projets/laminotte' ,
    },
    {
    id:"3",
    image:'../assets/images/biereacademy/biereac.jpg',
    title:'E-COMMERCE',
    name:'Bière Academy',
    text:'',
    lien:'/projets/biereacademy' 
  },
  {
    id:"4",
    image:'../assets/images/aixenscene/aixenscene.jpg',
    title:'Site vitrine',
    name:'Concert Aix en Scene',
    text:'',
    lien:'/projets/aixenscene' 
  },
  {
    id:"5",
    image:'./assets/images/refutge/refutge.jpg',
    title:'Sitre vitrine ',
    name:'Refutge',
    text:'',
    lien:'/projets/refutge' 
  },
  {
    id:"6",
    image:'./assets/images/ecommerce/sportbak.gif',
    title:'Fullstack Angular & Web Design ',
    name:'Sportbak Store',
    text:'Développer une plateforme web d’application de Boutique en ligne et répondre aux besoins de leurs clients.',
    lien:'/projets/sportbakstore' 
  },
  {
    id:"7",
    image:'./assets/images/webdesign/futbak.jpg',
    title:'Web Design & Front-end Angular ',
    name:'Sportbak / Futbak',
    lien:'/projets/webdesign' ,
    // sourceCode:'https://github.com/baypp07/eshop',
  },

  {
    id:"8",
    image:'./assets/images/eshop/eshop.gif',
    title:'Eshop / bootstrap ',
    name:'Fullstack Angular 8 + Realtime Database',
    text:"Développer une plateforme eshop pour les clients puis gérer des produits et des commandes clients pour les admins",
    lien:'https://github.com/baypp07/eshop' ,
    sourceCode:'https://github.com/baypp07/eshop',
  },
  {
    id:"9",
    image:'../assets/images/designgraf.png',
    title:'Design de la marque et de sa communication',
    name:'Start-up / restauration',
    text:'Accompagner dans la création de logotype, charte graphique ainsi que ses supports de communication.',
    lien:'/projets/graphicdesign' 
  },
  

  ];

  ngOnInit() {
  }

}
