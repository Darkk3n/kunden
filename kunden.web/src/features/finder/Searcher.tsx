import React from "react";
import * as FcIcons from 'react-icons/fc';

interface Props {
   searchClick: () => void,
   setQuery: (e: React.ChangeEvent<HTMLInputElement>) => void
}

const Searcher = ({ searchClick, setQuery }: Props) => {
   return (
      <div className='search-header'>
         <input type='text' placeholder='Buscar...' onChange={e => setQuery(e)}></input>
         <button type='submit' onClick={searchClick} className='search-button'><FcIcons.FcSearch size={20} /></button>
      </div>
   )
}

export default Searcher;