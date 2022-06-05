import { observer } from "mobx-react-lite";
import React from "react";
import { Rating, Segment, Table } from "semantic-ui-react";
import { CustomerRateDisplay } from "../../app/models/customer";

interface Props {
   ratings: CustomerRateDisplay[]
}
const CustomerScoreFields = ({ ratings }: Props) => {
   return (
      <Segment secondary>
         <Table celled singleLine>
            <Table.Header>
               <Table.Row>
                  <Table.HeaderCell>Fecha</Table.HeaderCell>
                  <Table.HeaderCell>Calificación</Table.HeaderCell>
                  <Table.HeaderCell>Comentarios</Table.HeaderCell>
               </Table.Row>
            </Table.Header>
            <Table.Body>
               {ratings.map(r => (
                  <Table.Row key={r.irn}>
                     <Table.Cell width={2}>{r.eventDate}</Table.Cell>
                     <Table.Cell width={4}><Rating icon="star" defaultRating={r.rate} maxRating={5} size='huge' disabled /></Table.Cell>
                     <Table.Cell width={10}>{r.comments}</Table.Cell>
                  </Table.Row>
               ))}
            </Table.Body>
         </Table>
      </Segment>
   )
}

export default observer(CustomerScoreFields);