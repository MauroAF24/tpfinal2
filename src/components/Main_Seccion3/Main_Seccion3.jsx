import React from 'react';
import './Main_Seccion3.css'
const Main_Seccion3 = () => {
    return (
        <div className='h-screen bg-[#f8f4e8] p-10'>
            <hr className='border-1 rounded-full flex justify-content  mx-auto text-gray-200' />
            <div className="flex flex-col md:flex-row items-center max-w-5xl mx-auto mt-30 bg-white h-80 rounded-l-full">
                    <div className=" md:w-1/2  mb-8 md:mb-0">
                        <div className="relative ml-10 transform -translate-x-1/10 ">
                            <div className="w-96 h-96 bg-[#aa8960] rounded-t-full overflow-hidden mb-17  " >
                                <img src="img/about.jpg" alt="About Us"className="w-full h-full object-cover object-top"/>
                            </div>
                        </div>
                    </div>

            
                    <div className="w-full md:w-1/2 pl-0 md:pl-8 px-20 transform -translate-x-1/10 ">
                        <h2 className="text-6xl font-bold mb-6">About Us</h2>
                            <hr className="border-t-2 border-[#2d3d37] w-20 mb-6 " />
                                <p className=" texto text-lg text-gray-600 mb-2">
                                    The legal definition of a charitable organization (and of <br />charity) 
                                    varies between countries and in some instances,
                                    regions of the country. The regulation, the tax treatment, and the way in which charity 
                                    law affects charitable organizations <br/> also vary.
                                </p>
                                    <a href=''className="texto" >
                                    <h3 className='text-[#000] text-bold text-lg border-b-2 w-25 font-bold hover:scale-105 transition 
                                        duration-700 ease-in-out transform  '>Read More</h3>
                                    </a>
                    </div>
            </div>
        
                  <hr className='border-1 rounded-full flex justify-content mx-auto text-gray-200 mt-30' />

        
        </div>
    );
};

export { Main_Seccion3};