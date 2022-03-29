import { Button, Item, Segment } from "semantic-ui-react";
import { Customer } from "../../app/models/customer";

interface Props {
   c: Customer
}

const CustomerDetails = ({ c }: Props) => {

   return (
      <Segment.Group style={{
         width: 800, paddingBottom: 5, left: 550
      }}>
         <Segment>
            <Item.Group>
               <Item>
                  <Item.Image size="tiny" circular src='/assets/user.png' />
                  <Item.Content>
                     <Item.Header as='h2'>{c.firstName} {c.lastName}</Item.Header>
                  </Item.Content>
               </Item>
               <Item.Content>
                  RFC: {c.rfc}
               </Item.Content>
               <Item.Content>
                  INE: {c.ine}
               </Item.Content>
               <Item.Content>
                  CURP: {c.curp}
               </Item.Content>
               <Item>
                  <Item.Content>
                     <Button color='teal' floated='left' content='Editar' />
                     <Button color='red' floated='left' content='Eliminar' />
                  </Item.Content>
               </Item>
            </Item.Group>
         </Segment>
      </Segment.Group>
   )
}

export default CustomerDetails;