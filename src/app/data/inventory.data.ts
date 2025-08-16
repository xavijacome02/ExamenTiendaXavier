import { Company } from "../models/company.model";
import { Stock } from "../models/stock.model";

export const inventoryData: {
    company: Company;
    stock: Stock[];
} = {
    company: {
        ruc: "0999999999001",
        nombre: "Fashion Trends",
        direccion: {
            ciudad: "Guayaquil",
            callePrincipal: "Av. Principal 100",
            calleSecundaria: "Calle 1",
            codigoPostal: "090150",
        },
        telefono: "+593 4 123 4567",
        email: "info@fashiontrends.ec",
        sucursales: [
            {
                id: "GYE-CENTRO",
                nombre: "Guayaquil Centro",
                direccion: {
                    ciudad: "Guayaquil",
                    callePrincipal: "Av. 9 de Octubre",
                    calleSecundaria: "Boyacá",
                    codigoPostal: "090112",
                },
                ciudad: "Guayaquil",
            },
            {
                id: "GYE-ALBORADA",
                nombre: "Guayaquil Alborada",
                direccion: {
                    ciudad: "Guayaquil",
                    callePrincipal: "Av. Benjamín Carrión",
                    calleSecundaria: "S/N",
                    codigoPostal: "090505",
                },
                ciudad: "Guayaquil",
            },
            {
                id: "UIO-QUICENTRO",
                nombre: "Quito Quicentro",
                direccion: {
                    ciudad: "Quito",
                    callePrincipal: "Av. Naciones Unidas",
                    calleSecundaria: "Amazonas",
                    codigoPostal: "170513",
                },
                ciudad: "Quito",
            },
        ],
    },

    stock: [
        // Blusa 
        {
            id: 1,
            sucursalId: "GYE-CENTRO",
            producto: { id: 500, nombre: "Blusa Seda Blanca", categoria: {id:"1",description:"prueba1"} },
            cantidad: 10,
        },
        {
            id: 2,
            sucursalId: "GYE-ALBORADA",
            producto: { id: 500, nombre: "Blusa Seda Blanca", categoria: {id:"1",description:"prueba1"} },
            cantidad: 6,
        },
        {
            id: 3,
            sucursalId: "UIO-QUICENTRO",
            producto: { id: 500, nombre: "Blusa Seda Blanca", categoria: {id:"1",description:"prueba1"} },
            cantidad: 4,
        },

        // Pantalon
        {
            id: 4,
            sucursalId: "GYE-CENTRO",
            producto: { id: 501, nombre: "Pantalon Skinny Azul", categoria: {id:"1",description:"prueba1"} },
            cantidad: 12,
        },
        {
            id: 5,
            sucursalId: "GYE-ALBORADA",
            producto: { id: 501, nombre: "Pantalon Skinny Azul", categoria: {id:"1",description:"prueba1"} },
            cantidad: 5,
        },
        {
            id: 6,
            sucursalId: "UIO-QUICENTRO",
            producto: { id: 501, nombre: "Pantalon Skinny Azul", categoria: {id:"1",description:"prueba1"} },
            cantidad: 3,
        },

        // Vestido 
        {
            id: 7,
            sucursalId: "GYE-CENTRO",
            producto: { id: 502, nombre: "Vestido Floral", categoria: {id:"1",description:"prueba1"} },
            cantidad: 5,
        },
        {
            id: 8,
            sucursalId: "GYE-ALBORADA",
            producto: { id: 502, nombre: "Vestido Floral", categoria: {id:"1",description:"prueba1"} },
            cantidad: 2,
        },
        {
            id: 9,
            sucursalId: "UIO-QUICENTRO",
            producto: { id: 502, nombre: "Vestido Floral", categoria: {id:"1",description:"prueba1"} },
            cantidad: 4,
        },
    ],
};
