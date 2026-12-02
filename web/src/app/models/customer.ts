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
   postalCode: string,
   customerRates: CustomerRateDisplay[]
}

export interface CustomerRateInput {
   customerirn: string,
   eventDate: Date | null,
   rate: string | number | undefined,
   comments: string
}

export interface CustomerRateDisplay {
   irn: string,
   // Sent by the API as a "yyyy/MM/dd" string (DateOnlyConverter).
   eventDate: string,
   rate: string | number | undefined,
   comments: string
}

export interface CustomerSelect {
   key: '',
   value: '',
   text: ''
}

export interface CustomerSearchResult {
   irn: string,
   ine: string,
   curp: string,
   rfc: string,
   firstName: string,
   lastName: string,
   rating: number
}