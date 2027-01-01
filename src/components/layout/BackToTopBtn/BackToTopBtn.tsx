import React, { useEffect } from "react";
import "./BackToTopBtn.css";
import {useState } from 'react';

function BackToTopBtn (){
    const [visible, setVisible] = useState<boolean>(false);
    let onScroll = ()=>{
            if(window.scrollY>300)
                setVisible(true);
            else
                setVisible(false);

        }
    useEffect(() =>{
        window.addEventListener('scroll',onScroll)
        return window.removeEventListener('scroll',onScroll)
    },[])

    if(!visible)
        return null;
    else{
        const scrollToTop = () =>{
            window.scrollTo({ top: 0, behavior: "smooth" })
        };
        return (
            
            <button className="back-to-top" aria-label="Revenir en haut" onClick={scrollToTop}>
                ↑ 
            </button>
            
    
        )
    }
}
export default BackToTopBtn;