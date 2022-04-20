import { observer } from "mobx-react-lite";
import { Header, Segment } from "semantic-ui-react";
import KundenTextInput from "../../app/common/form/KundenTextInput";

const CustomerAddressFields = () => {
   return (
      <Segment secondary>
         <Header sub content='Dirección' />
         <label>Dirección 1</label>
         <KundenTextInput placeholder='Dirección 1' name='address1' />
         <label>Dirección 2</label>
         <KundenTextInput placeholder='Dirección 2' name='address2' />
         <label>Dirección 3</label>
         <KundenTextInput placeholder='Dirección 3' name='address3' />
         <label>Ciudad</label>
         <KundenTextInput placeholder='Ciudad' name='city' />
         <label>Estado</label>
         <KundenTextInput placeholder='Estado' name='state' />
         <label>Código Postal</label>
         <KundenTextInput placeholder='Código Postal' name='postalCode' />
      </Segment>
   )
}

export default observer(CustomerAddressFields);