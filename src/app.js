/*
File: index.html
Author: El Miri Martin
Copyright: 2026,El Miri Martin
Group: Szoft I/N
Date: 2026-04-23
Github: https://github.com/Martin91625
Licenc: MIT
*/

import * as bootstrap from 'bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css';
import Swal from 'sweetalert2';

const propertyList = [
    {id: 1,
     type: 'sale',
     price: 100,
     city: 'Szöged',
     baseArea: 80   
    },

    {id: 2,
     type: 'rent',
     price: 150,
     city: 'Kalocsa',
     baseArea: 131   
    },

    {id: 3,
     type: 'sale',
     price: 193,
     city: 'Budapest',
     baseArea: 60   
    },
    {id: 4,
     type: 'sale',
     price: 102,
     city: 'Budapest',
     baseArea: 88   
    },
    {id: 5,
     type: 'rent',
     price: 162,
     city: 'Pécs',
     baseArea: 98   
    }
]

const doc = {
    tbody: document.querySelector('#tbody'),
    aboutButton: document.querySelector('#aboutButton')
}

var rows = '';

propertyList.forEach(prop => {
    var row = `
        <tr>
            <td>${prop.id}</td>
            <td>${prop.type}</td>
            <td>${prop.price}</td>
            <td>${prop.city}</td>
            <td>${prop.baseArea}</td>
        </tr>
    `
    rows += row;
});
doc.tbody.innerHTML = rows;

doc.aboutButton.addEventListener('click', () => {
    Swal.fire({
        title: 'Névjegy',
        text: 'El Miri Martin, I/N, 2026-04-23'
    })
});