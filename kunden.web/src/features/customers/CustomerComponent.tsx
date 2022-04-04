import * as AiIcons from 'react-icons/ai';
import * as MdIcons from 'react-icons/md';
import { Button, Item, Segment } from "semantic-ui-react";
import { Customer } from '../../app/models/customer';
import { useStore } from '../../app/stores/store';

interface Props {
   c: Customer,
   isSearch: boolean
}

const CustomerComponent = ({ c, isSearch }: Props) => {
   const { customerStore } = useStore();
   const { deleteCustomer } = customerStore;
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
                  {isSearch ? (
                     <>
                        <Item.Content>
                           <Button size='mini' color='blue' floated='left' content={<AiIcons.AiFillInfoCircle size={20} title='Más información...' />} />
                        </Item.Content>
                     </>
                  ) : (
                     <>
                        <Item.Content>
                           <Button size='mini' color='teal' floated='left' content={<AiIcons.AiFillEdit size={20} title='Editar' />} />
                           <Button size='mini' color='red' floated='left' content={<MdIcons.MdDelete size={20} title='Eliminar' onClick={() => deleteCustomer(c.irn)} />} />
                        </Item.Content>
                     </>
                  )
                  }
               </Item>
            </Item.Group>
         </Segment>
      </Segment.Group>
   )
}

export default CustomerComponent;