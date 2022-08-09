import { observer } from "mobx-react-lite";
import { Segment } from "semantic-ui-react";
import KundenTextInput from "../../../app/common/form/KundenTextInput";

const CustomerAddressFields = () => {
   return (
      <Segment secondary>
         <label>Calle *</label>
         <KundenTextInput placeholder='Calle' name='address1' />
         <label>Colonia *</label>
         <KundenTextInput placeholder='Colonia' name='address2' />
         <label>Referencias</label>
         <KundenTextInput placeholder='Referencias' name='address3' />
         <label>Ciudad *</label>
         <KundenTextInput placeholder='Ciudad' name='city' />
         <label>Estado *</label>
         <KundenTextInput placeholder='Estado' name='state' />
         <label>Código Postal *</label>
         <KundenTextInput placeholder='Código Postal' name='postalCode' />
      </Segment>
   )
}

export default observer(CustomerAddressFields);