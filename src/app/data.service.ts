import { Injectable } from '@angular/core';
import { Sucursal } from './models/sucursal.model';

@Injectable({ providedIn: 'root' })
export class DataService {

    private sucursales: Sucursal[] = [
        {
            id: 'GYE-CENTRO',
            nombre: 'Guayaquil Centro',
            direccion: { ciudad: 'Guayaquil', callePrincipal: 'Av. 9 de Octubre', calleSecundaria: 'Boyacá', codigoPostal: '090112' },
            ciudad: 'Guayaquil'
        },
        {
            id: 'UIO-QUICENTRO',
            nombre: 'Quito Quicentro',
            direccion: { ciudad: 'Quito', callePrincipal: 'Av. Naciones Unidas', calleSecundaria: 'Amazonas', codigoPostal: '170513' },
            ciudad: 'Quito'
        }
    ];

    getSucursales(): Sucursal[] {
        return this.sucursales;
    }
}
