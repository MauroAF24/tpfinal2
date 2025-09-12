import React from 'react';
import './Footer'
import './Footer.css'


const Footer = () => {
    return (
        <div className='h-15 bg-[#f8f4e8] '>
            <hr className='border-1 rounded-full flex justify-content mx-17 text-gray-200  '/>
            <div className='flex flex-row justify-between items-center mt-5 estrella mx-17 text-gray-400 text-sm'>
                <p>Designed By Tanim Khan</p>
                <p>WWW.Dribbles.Com/Tanim_ui</p>
            </div>


        </div>
    );
};

export { Footer } ;