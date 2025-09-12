import './Header.css'
import React from 'react';

import './Header'
const Header = ({text}) => {
        const lenght = text.length;
        const deg = 360 / lenght;
    

    return (
    <header className="flex justify-content  border-black h-170">
        <div className="bg-[#f8f4e8]  w-165 flex flex-col items-center">
            <div className='flex flex-col items-center mt-5'>
                <h4 className='logo flex justify-self-start p-7 mr-5 w-120 font-semibold text-2xl'>T a </h4>
                <h1 className=" font-bold text-6xl mr-27"> Charity Is An <hr className='border-none'/>Act Of A Soft <hr className='border-none'/> Heart. </h1>
                <p className='texto mt-5 mr-24 text-gray-500'>We've spent the last <span className='font-semibold'>5 years </span> helping over <span className='font-semibold'>25,00000 </span>
                            <hr className='border-none' />teams just like yourself create and sustain 
                            <hr className='border-none' />successful online support.</p>
            <div className='flex items-center gap-5 mt-5 w-130'>
                <a href="" className='bg-[#00725c] border-2 border-[#34726a] text-white font-bold py-3 rounded-7 px-8 ml-10 hover:scale-105 shadow-[-6px_6px_0px_#f0e3c7] transition 
                duration-700 ease-in-out transform'>Donate Now</a>

                <div><img src="img/flecha_transparente.png"alt="" className='h-20' /></div>
                
                <div className="spinning-text-wrapper ">
                    <div className="spinning-text">
                        <p>{text.split("").map((letra,i)=>(
                            <span key={i}
                            style={{
                                transform: `rotate(${deg*i}deg)`,
                            }}>
                            {letra}
                            </span>
                        ))}</p>
                        
                    
                    </div>
                    <a href="" className=''>
                        <i class="bi bi-play-fill ml-1 text-2xl"></i>
                    </a>
                </div>
            </div>

            <div className='mt-10 px-23 redes'>
                <ul className='flex justify-around mt-10 gap-14 '>
                    <li className='hover:bg-[#e6d3a8] px-3 py-1 rounded transition 
                        duration-700 ease-in-out transform'><a href="">YouTube</a></li>
                    <li className='py-1'><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-dot mt-1" viewBox="0 0 16 16">
                        <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3"/>
                        </svg></li>
                    <li className='hover:bg-[#e6d3a8] px-3 py-1 rounded transition 
                        duration-700 ease-in-out transform'><a href="">Facebook</a></li>
                    <li className='py-1'><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-dot mt-1" viewBox="0 0 16 16">
                        <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3"/>
                        </svg></li>
                    <li className='hover:bg-[#e6d3a8] px-3 py-1 rounded transition 
                        duration-700 ease-in-out transform'><a href="">Instagram</a></li>
                </ul>
            </div>

            </div>
        </div>
        <div className="bg-[#ffd75c] w-165 h-170">
            <div className='redes'>
                <ul className='flex justify-center mt-10 gap-10'>
                    <li className="hover:bg-[#ffcc00] px-3 py-1 rounded transition 
                        duration-700 ease-in-out transform"><a href="">About Us</a></li>
                    <li className=""><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-dot mt-1" viewBox="0 0 16 16">
                        <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3"/>
                        </svg></li>
                    <li className="hover:bg-[#ffcc00] px-3 py-1 rounded transition 
                        duration-700 ease-in-out transform"><a href="">Campaing</a></li>
                    <li className=""><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-dot mt-1" viewBox="0 0 16 16">
                        <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3"/>
                        </svg></li>
                    <li className="hover:bg-[#ffcc00] px-3 py-1 rounded transition 
                        duration-700 ease-in-out transform"><a href="">Contact Us</a></li>
                </ul>
            </div>
            <img src="img/imagenHero.jpg" alt=""  className='mt-11 w-114 object-cover'/>
        </div>
        
    </header>
);

};

export { Header };


