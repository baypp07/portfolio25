import { Theme } from './symbols';

export const lightTheme : Theme = {
    name : 'light',
    properties : {
        //card projets
        '--background-dark': '#2d3548',
        '--text-light': 'rgba(255,255,255,0.6)',
        '--text-lighter': 'rgba(255,255,255,0.9)',
        '--spacing-s': '8px',
        '--spacing-m': '16px',
        '--spacing-l': '24px',
        '--spacing-xl': '32px',
        '--spacing-xxl': '54px',
        '--width-container': '1200px',

        //fin card projets
        '--background': '#cadcdac7',
        '--on-background':'#000',
        '--primary': '#79A79D',
        // '--primary': '#EACFC4',

       
        '--box-color':'#79A79D',
        
        '--blueboxcolor':'#DECEBF',

        '--darkforbutton':'#DECEBF',
        '--bottonColor':'#EACFC4',
        '--on-button':'#E7E2DC',
        '--logo':'#79A79D',

        '--boxshadow':'3px 4px 7px rgba(0, 0, 0, 0.35),inset -1px -2px 12px rgba(117, 76, 36, 0.47)',
        

        '--transition': 'all 0.3s ease 0s',
        '--transform': 'scale(1.05)',
        '--boxshadow-hover':'0px 35px 77px -17px rgba(0, 0, 0, 0.64),inset -1px -2px 12px rgba(117, 76, 36, 0.47)',
        '--boxshadow-reverse':'3px 4px 7px rgba(0, 0, 0, 0.35),inset 1px -2px 12px rgba(117, 76, 36, 0.47)',
        //webdesign
        '--processus-webdesign':'url("/assets/images/webdesign/processuslight.png")',
        '--identity-webdesign':'url("/assets/images/webdesign/identitylight.png")',
        
        //ecommerce
        '--processus-ecommerce':'url("/assets/images/ecommerce/processuslight.png")',
        '--identity-ecommerce':'url("/assets/images/ecommerce/identitylight.png")',
        
        //graphic desgin
        '--processus-graphicdesign':'url("/assets/images/graphicdesign/processuslight.png")',
    
    }
};