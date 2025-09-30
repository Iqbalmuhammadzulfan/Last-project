import React from "react";

const Navbar = ({containerStyle, setMenuOpened}) => {
    const navLink = [
        {path: '/', title: 'Home'},
        {path: '/menu', title: 'Menu'},
        {path: '/blog', title: 'Blog'},
        {path: '/contact', title: 'Contact'},
    ]
    return (
        <nav className={containerStyle}>
        {navLink.map((link)=>(
        <navLink onClick={()=>setMenuOpened(false)}
        key={link.title}
        to={link.path}
        className={({isActive})=> `${isActive ? "active-link": ""} px-3 py-2
        rounded-full uppercase text-m font-bold`}
        >
        {link.title}    
        </navLink>         
        ))}
        </nav>
    )
}

export default Navbar;