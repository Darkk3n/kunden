import CustomerAdress from "./customerAdress";

export interface Customer {
   irn: string,
   ine: string,
   curp: string,
   rfc: string,
   firstName: string,
   lastName: string,
   bornDate: Date | null,
   activeflag: boolean,
   customeraddresses: CustomerAdress[]
}