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
   customerAdresses: CustomerAdress[]
}

export interface CustomerFormInput {
   irn: string,
   ine: string,
   curp: string,
   rfc: string,
   firstName: string,
   lastName: string,
   bornDate: Date | null,
   activeflag: boolean,
   addressirn: string,
   customerIRN: string
   address1: string,
   address2: string,
   address3: string,
   city: string,
   state: string,
   postalCode: string
}