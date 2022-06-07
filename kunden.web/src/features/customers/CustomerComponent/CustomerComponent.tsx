import { observer } from 'mobx-react-lite';
import { useState } from 'react';
import * as AiIcons from 'react-icons/ai';
import * as MdIcons from 'react-icons/md';
import { Link } from 'react-router-dom';
import { Button, Confirm, Item, Segment } from "semantic-ui-react";
import { Customer } from '../../../app/models/customer';
import { useStore } from '../../../app/stores/store';
import CustomerRate from '../CustomerRate/CustomerRate';
import './CustomerComponent.css';

interface Props {
   c: Customer
}

const CustomerComponent = ({ c }: Props) => {
   const { customerStore, modalStore } = useStore();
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
                  <label className='title'>RFC: </label>
                  {c.rfc}
               </Item.Content>
               <Item.Content>
                  <label className='title'>INE: </label>
                  {c.ine}
               </Item.Content>
               <Item.Content>
                  <label className='title'>CURP: </label>
                  {c.curp}
               </Item.Content>
               <Item>
                  <Item.Content>
                     <Button as={Link}
                        to={`/manage/${c.irn}`}
                        size='mini'
                        color='teal'
                        floated='left'
                        content={<AiIcons.AiFillEdit size={20} title='Editar' />} />
                     <Button color='yellow'
                        size='mini'
                        floated='left'
                        content={<AiIcons.AiFillStar size={20} title='Nueva Calificación' />}
                        onClick={() => modalStore.openModal(<CustomerRate customerirn={c.irn} />)}
                     />
                     <Button size='mini'
                        color='red'
                        floated='left'
                        content={<MdIcons.MdDelete size={20}
                           title='Eliminar'
                           onClick={show} />} />
                     <Confirm open={confirm} onCancel={close} onConfirm={() => deleteCustomer(c.irn)} cancelButton='Cancelar' content='¿Desea eliminar este registro?' />
                  </Item.Content>
               </Item>
            </Item.Group>
         </Segment>
      </Segment.Group>
   )
}

export default observer(CustomerComponent);