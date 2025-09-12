import React from 'react';
import './Main_Seccion6'
import './Main_Seccion6.css'


const Main_Seccion6 = () => {
    return (
        <div className='h-screen bg-[#f8f4e8]'>
            <div className='h-80 w-full mb-30 bg-[#00715c] flex flex-row justify-center items-center gap-40 text-white bg-lineas'>
                <div className='mr-20'>
                    <h3 className='text-7xl font-bold'>Let's Help Other With <br />
                        Your Charity                
                    </h3></div>
                <div className='ml-25 estrella'>
                    <a href="" className="bg-[#fed65c] p-5 px-7 text-[#7a7030] font-bold hover:scale-110 transition 
                                        duration-700 ease-in-out transform">Donate row</a>
                </div>

            </div>

        </div>
    );
};

export { Main_Seccion6 } ;