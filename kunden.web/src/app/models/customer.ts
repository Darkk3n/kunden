import CustomerAdress from "./customerAdress";

export interface Customer {
   IRN: string,
   INE: string,
   CURP: string,
   RFC: string,
   FirstName: string,
   LastName: string,
   BornDate: Date | null,
   ActiveFlag: boolean,
   CustomerAdresses: CustomerAdress[]
}