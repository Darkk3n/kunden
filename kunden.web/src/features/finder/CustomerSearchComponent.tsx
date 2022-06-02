import * as AiIcons from 'react-icons/ai';
import { Button, Item, Rating, Segment } from "semantic-ui-react";
import { CustomerSearchResult } from "../../app/models/customer";

interface Props {
   c: CustomerSearchResult
}

const CustomerSearchComponent = ({ c }: Props) => {
   return (
      <Segment.Group className='group'>
         <Segment className='card'>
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
                     <Button size='mini' color='blue' floated='left' content={<AiIcons.AiFillInfoCircle size={20} title='Más información...' />} />
                     <Rating disabled size='huge' icon='star' defaultRating={c.rating} maxRating={5} />
                  </Item.Content>
               </Item>
            </Item.Group>
         </Segment>
      </Segment.Group>
   )
}

export default CustomerSearchComponent;