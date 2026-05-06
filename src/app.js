/*
* File: app.js
* Author: Nagy Szemere
* Copyright: 2026, Nagy János
* Group: Szoft I/N
* Date: 2026-05-06
* Github: https://github.com/szetyix/
* Licenc: MIT
*/

import * as bootstrap from 'bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import './style.css'

console.log('Valami')


const albumok = [
  { eloado: 'Pink Floyd', cim: 'The Dark Side of the Moon', ev: 1973, mufaj: 'Progressive Rock', hossz: 43 },
  { eloado: 'Michael Jackson', cim: 'Thriller', ev: 1982, mufaj: 'Pop', hossz: 42 },
  { eloado: 'Miles Davis', cim: 'Kind of Blue', ev: 1959, mufaj: 'Jazz', hossz: 45 },
  { eloado: 'The Beatles', cim: 'Abbey Road', ev: 1969, mufaj: 'Rock', hossz: 47 },
  { eloado: 'Queen', cim: 'A Night at the Opera', ev: 1975, mufaj: 'Rock', hossz: 43 },
  { eloado: 'Adele', cim: '21', ev: 2011, mufaj: 'Pop', hossz: 48 },
  { eloado: 'Kendrick Lamar', cim: 'To Pimp a Butterfly', ev: 2015, mufaj: 'Hip Hop', hossz: 79 },
  { eloado: 'Led Zeppelin', cim: 'Led Zeppelin IV', ev: 1971, mufaj: 'Hard Rock', hossz: 42 }
];


const tableBody = document.getElementById('album-table-body');

albumok.forEach(album => {
  const row = document.createElement('tr');
  row.innerHTML = `
    <td>${album.eloado}</td>
    <td>${album.cim}${album.hossz > 50 ? ' <span class="dupla-album">Dupla album</span>' : ''}</td>
    <td>${album.ev}</td>
    <td>${album.mufaj}</td>
    <td>${album.hossz} perc</td>
  `;
  tableBody.appendChild(row);
});
