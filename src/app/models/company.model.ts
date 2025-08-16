import { Address } from "./address.model";
import { Sucursal } from "./sucursal.model";

export class Company {
    ruc!: string;
    nombre!: string;
    direccion!: Address;   

    telefono?: string;
    email?: string;
    sucursales!: Sucursal[];
}
