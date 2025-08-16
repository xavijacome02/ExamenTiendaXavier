import { Product } from "./product.model";

export class Stock {
    id!: number;
    sucursalId!: string;
    producto!: Product;
    cantidad!: number;
}
