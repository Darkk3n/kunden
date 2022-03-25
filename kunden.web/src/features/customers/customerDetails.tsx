import { Button, Item, Segment } from "semantic-ui-react";
import { Customer } from "../../app/models/customer";

interface Props {
   c: Customer
}

const CustomerDetails = ({ c }: Props) => {

   return (
      <Segment.Group>
         <Segment>
            <Item.Group>
               <Item>
                  <Item.Image size="tiny" circular src='/assets/user.png' />
                  <Item.Content>
                     <Item.Header>{c.FirstName} {c.LastName}</Item.Header>
                  </Item.Content>
               </Item>
               <Item>
                  <Item.Content>
                     <Button color='red' floated='right' content='Eliminar' />
                     <Button color='teal' floated='right' content='Editar' />
                  </Item.Content>
               </Item>
            </Item.Group>
         </Segment>
      </Segment.Group>
   )
}

export default CustomerDetails;