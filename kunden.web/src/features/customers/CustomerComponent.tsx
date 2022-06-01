import { observer } from 'mobx-react-lite';
import { useState } from 'react';
import * as AiIcons from 'react-icons/ai';
import * as MdIcons from 'react-icons/md';
import { Link } from 'react-router-dom';
import { Button, Confirm, Item, Rating, Segment } from "semantic-ui-react";
import { Customer } from '../../app/models/customer';
import { useStore } from '../../app/stores/store';


interface Props {
   c: Customer,
   isSearch: boolean
}

const CustomerComponent = ({ c, isSearch }: Props) => {
   const { customerStore } = useStore();
   const { deleteCustomer } = customerStore;

   const [confirm, setConfirm] = useState<boolean>(false);

   const show = () => setConfirm(true);
   const close = () => setConfirm(false);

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
                           <Rating disabled size='huge' icon='star' defaultRating={3} maxRating={5} />
                        </Item.Content>
                     </>
                  ) : (
                     <>
                        <Item.Content>
                           <Button as={Link} to={`/manage/${c.irn}`} size='mini' color='teal' floated='left' content={<AiIcons.AiFillEdit size={20} title='Editar' />} />
                           <Button size='mini' color='red' floated='left' content={<MdIcons.MdDelete size={20} title='Eliminar' onClick={show} />} />
                           <Confirm open={confirm} onCancel={close} onConfirm={() => deleteCustomer(c.irn)} cancelButton='Cancelar' content='¿Desea eliminar este registro?' />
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

export default observer(CustomerComponent);