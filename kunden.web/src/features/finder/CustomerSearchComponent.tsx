import * as AiIcons from 'react-icons/ai';
import { Button, Item, Rating, Segment } from "semantic-ui-react";
import { CustomerSearchResult } from "../../app/models/customer";
import './CustomerSearchComponent.css';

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
                  <label className='title'>
                     {'RFC: '}
                  </label>
                  {c.rfc}
               </Item.Content>
               <Item.Content>
                  <label className='title'>
                     {'INE: '}
                  </label>
                  {c.ine}
               </Item.Content>
               <Item.Content>
                  <label className='title'>
                     {'CURP: '}
                  </label>
                  {c.curp}
               </Item.Content>
               <Item.Content>
                  <label className='title'>
                     Calificación:
                  </label>
                  {
                     c.rating === 0 ?
                        ' N/A' :
                        <Rating disabled size='huge' icon='star' defaultRating={c.rating} maxRating={5} />
                  }
               </Item.Content>
               <Item>
                  <Item.Content>
                     <Button size='mini' color='blue' floated='left' content={<AiIcons.AiFillInfoCircle size={20} title='Más información...' />} />
                  </Item.Content>
               </Item>
            </Item.Group>
         </Segment>
      </Segment.Group>
   )
}

export default CustomerSearchComponent;