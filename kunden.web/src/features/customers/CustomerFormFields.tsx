import { ErrorMessage } from "formik";
import { observer } from "mobx-react-lite";
import React from "react";
import * as AiIcons from 'react-icons/ai';
import * as GiIcons from 'react-icons/gi';
import { Link } from "react-router-dom";
import { Button, Label } from "semantic-ui-react";
import KundenDateInput from "../../app/common/form/KundenDateInput";
import KundenTextInput from "../../app/common/form/KundenTextInput";


interface Props {
   loading: boolean,
   isSubmitting: boolean,
   dirty: boolean,
   isValid: boolean,
   errors: any
}
const CustomerFormFields = ({ loading, isSubmitting, dirty, isValid, errors }: Props) => {
   return (
      <>
         <label>Nombre</label>
         <KundenTextInput name='firstName' placeholder='Nombre' />
         <label>Apellidos</label>
         <KundenTextInput name='lastName' placeholder='Apellido(s)' />
         <label>INE</label>
         <KundenTextInput name='ine' placeholder='INE' />
         <label>RFC</label>
         <KundenTextInput name='rfc' placeholder='RFC' />
         <label>CURP</label>
         <KundenTextInput name='curp' placeholder='CURP' />
         <label>Fecha de Nacimiento</label>
         <KundenDateInput
            placeholderText="Fecha de Nacimiento"
            name='bornDate'
            dateFormat='dd/MM/yyyy'
         />
         <ErrorMessage
            name='error' render={() => <Label style={{ marginBotom: 10 }} basic color='red' content={errors.error} />} />
         <Button
            loading={loading}
            floated='left'
            positive
            type='submit'
            size='mini'
            content={<AiIcons.AiFillCheckCircle size={20} />}
            disabled={isSubmitting || !dirty || !isValid}
            title='Envíar' />
         <Button
            size='mini'
            negative
            as={Link}
            to='/customers'
            floated='left'
            type='button'
            content={<GiIcons.GiCancel size={20} />}
            title='Cancelar' />
      </>
   )
}

export default observer(CustomerFormFields);