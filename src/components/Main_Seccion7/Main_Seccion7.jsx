import React from 'react';
import './Main_Seccion7'
import './Main_Seccion7.css'

const Main_Seccion7 = () => {
    return (
        <div className='h-screen bg-[#f8f4e8] flex flex-row justify-around  transform -translate-y-60 '>
            <div className='flex flex-col gap-10  '>
                <h4 className='text-2xl font-bold'>Newsletter</h4>
                <p className='estrella'>Subscribe to our newsletter to get more informations</p>
                <div className='bg-white w-100 p-1 rounded-lg flex flex-row estrella'>
                    <input type="text" placeholder='Email address' className='w-60 p-3 rounded-l-lg  border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#00715c] focus:border-transparent'/>
                    <a href="" className='w-30 bg-[#00715c] p-4 ml-6 rounded-r-lg text-white  border-2'>Subscribe</a>
                </div>
            </div>
            
            <div className='flex flex-row gap-40 '>
                <div className='flex flex-col gap-10  '>
                    <h4 className='text-2xl font-bold'>Navegation</h4>
                    <div>
                        <ul className='flex flex-col gap-3 estrella'>
                            <li><a href="">Home</a></li>
                            <li><a href="">Campaing</a></li>
                            <li><a href="">Team</a></li>
                        </ul>
                    </div>
                </div>
                <div className='flex flex-col gap-10'>
                    <h4 className='text-2xl font-bold'>About Us</h4>
                    <div>
                        <ul className='flex flex-col gap-3 estrella'>
                            <li><a href="">About Us</a></li>
                            <li><a href="">Contact</a></li>
                            <li><a href="">Address</a></li>
                        </ul>
                    </div>
                </div>
                <div className='flex flex-col gap-10'>
                    <h4 className='text-2xl font-bold'>Help</h4>
                    <div>
                        <ul className='flex flex-col gap-3 estrella'>
                            <li><a href="">Donar Guide</a></li>
                            <li><a href="">FAQ</a></li>
                            <li><a href="">We Are Hiring</a></li>
                            <li><a href="">Returns</a></li>
                        </ul>
                    </div>
                </div>
            </div>    


        </div>
    




);
};

export { Main_Seccion7 } ;