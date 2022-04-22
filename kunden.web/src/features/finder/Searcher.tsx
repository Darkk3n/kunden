import React from "react";
import * as FcIcons from 'react-icons/fc';

interface Props {
   searchClick: () => void,
   setQuery: (e: React.ChangeEvent<HTMLInputElement>) => void
}

const Searcher = ({ searchClick, setQuery }: Props) => {
   return (
      <div className='search-header'>
         <form onSubmit={searchClick}>
            <input title='Use palaras o nombres completos. Por ejemplo: 1.- John Doe 2.- Doe' type='text' placeholder='Buscar...' onChange={e => setQuery(e)}></input>
            <button type='submit' className='search-button'><FcIcons.FcSearch size={20} /></button>
         </form>
      </div >
   )
}

export default Searcher;