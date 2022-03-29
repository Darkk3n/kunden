import { useState } from 'react';
import { IconContext } from 'react-icons';
import * as AiIcons from 'react-icons/ai';
import * as FaIcons from 'react-icons/fa';
import * as FiIcons from 'react-icons/fi';
import { Link, useHistory } from "react-router-dom";
import './Menu.css';

const Menu = () => {
   const [sidebar, setSidebar] = useState(false);
   const history = useHistory();

   const showSidebar = () => setSidebar(!sidebar);

   interface MenuItem {
      title: string,
      path: string,
      icon: any,
      cName: string
   }

   const menuData: MenuItem[] = [
      // {
      //    title: 'Empresa',
      //    path: '/company',
      //    icon: <AiIcons.AiFillHome />,
      //    cName: 'nav-text'
      // },
      {
         title: 'Clientes',
         path: '/customers',
         icon: <FiIcons.FiUsers />,
         cName: 'nav-text'
      },
      {
         title: 'Buscador',
         path: '/search',
         icon: <FiIcons.FiSearch />,
         cName: 'nav-text'
      },
      {
         title: 'Configuración',
         path: '/config',
         icon: <FiIcons.FiSettings />,
         cName: 'nav-text'
      },
      {
         title: 'Cerrar Sesión',
         path: '/config',
         icon: <FaIcons.FaSignOutAlt />,
         cName: 'nav-text'
      }
   ]

   return (
      <>
         <IconContext.Provider value={{ color: '#fff' }}>
            <div className="navbar">
               <Link to='#' className="menu-bars">
                  <FaIcons.FaBars onClick={showSidebar} />
               </Link>
            </div>
            <nav className={sidebar ? 'nav-menu active' : 'nav-menu'}>
               <ul className='nav-menu-items' onClick={showSidebar}>
                  <li className="navbar-toogle">
                     <Link to='#' className='menu-bars'>
                        <AiIcons.AiOutlineClose />
                     </Link>
                  </li>
                  {
                     menuData.map((item: MenuItem, index: number) => {
                        return (
                           <li key={index} className={item.cName}>
                              <Link to={item.path} >
                                 {item.icon}
                                 <span>{item.title}</span>
                              </Link>
                           </li>
                        )
                     })
                  }
               </ul>
            </nav>
         </IconContext.Provider>
      </>
   )
}

export default Menu;