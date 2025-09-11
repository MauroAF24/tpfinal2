import React from 'react';
import './Main_Seccion2.css'

import './Main_Seccion2'
const Main_Seccion2 = () => {
    return (
        <div className="h-screen bg-[#f8f4e8] p-20 flex items-center gap-5">
            <div className='mx-auto'> 
                <div className='flex flex-col'>
                        <h1 className="text-7xl font-bold mb-4">
                            Support Your <br/> Community
                        </h1>
                        <hr className="mb-3 w-16 rounded-full text-gray-400 " />
                        <p className="text-lg mb-8 texto">
                        The legal definition of a charitable organization (and of charity) varies between countries and in some instances, affects charitable organizations also.
                        </p>
                </div>
                <div className="grid grid-cols-2 gap-5">
                        <div className="bg-white p-4 rounded shadow hover:scale-105 transition 
                            duration-700 ease-in-out transform">
                            <a href="">
                                <img src="img/jeringas.jpg" className="w-full h-60 object-cover object-bottom mb-4" />
                                <h3 className="text-lg roboto">Covid-19</h3>
                            </a>
                        </div>
                        <div className="bg-white p-4 rounded shadow hover:scale-105 transition 
                        duration-700 ease-in-out transform">
                            <a href="">
                                <img src="img/comida.jpg" alt="Food Bank" className="w-full h-60 object-cover object-left object-top mb-4" />
                                <h3 className="text-lg roboto">Food Bank</h3>
                            </a>
                        </div>
                </div>
            </div>
            <div className="flex flex-col gap-10 items-center" >
                <div className="bg-white p-4 rounded shadow max-w-md mr-10 hover:scale-105 transition 
                        duration-700 ease-in-out transform">
                            <a href="">
                                <img src="img/agua.jpg" alt="Safe Water" className="w-80 h-100 object-cover mb-4" />
                                <h3 className="text-lg roboto">Safe Water</h3>
                            </a>
                </div>
                    <a href='' className="texto border-b-2 border-gray-400 mr-5 hover:scale-110 transition 
                        duration-700 ease-in-out transform  ">
                        <h3 className='font-semibold'>View All Campaign</h3>
                    </a>
            </div>
        </div>
        

    );
};

export { Main_Seccion2 } ;