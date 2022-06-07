import { observer } from "mobx-react-lite";
import React from "react";
import { Segment } from "semantic-ui-react";
import KundenDateInput from "../../app/common/form/KundenDateInput";
import KundenTextInput from "../../app/common/form/KundenTextInput";

const CustomerFormFields = () => {
   return (
      <Segment secondary>
         <label>Nombre(s) *</label>
         <KundenTextInput name='firstName' placeholder='Nombre(s)' />
         <label>Apellidos *</label>
         <KundenTextInput name='lastName' placeholder='Apellido(s)' />
         <label>INE *</label>
         <KundenTextInput name='ine' placeholder='INE' />
         <label>RFC *</label>
         <KundenTextInput name='rfc' placeholder='RFC' />
         <label>CURP *</label>
         <KundenTextInput name='curp' placeholder='CURP' />
         <label>Fecha de Nacimiento *</label>
         <KundenDateInput
            placeholderText="Fecha de Nacimiento"
            name='bornDate'
            dateFormat='yyyy/MM/dd'
         />
      </Segment >
   )
}

export default observer(CustomerFormFields);