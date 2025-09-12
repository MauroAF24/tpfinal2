import React from 'react';
import './Main_Seccion5'
import './Main_Seccion5.css'

const Main_Seccion5 = () => {
    return (
        <div className='h-screen bg-[#f8f4e8] p-10  flex flex-col gap-5'>
                <div className='flex flex-row items-center max-w-5xl mx-auto bg-white h-70 rounded-l-full '>
                    <div className="relative ml-10 transform -translate-x-1/9  mt-26  ">
                            
                            <div className="relative w-96 h-96 bg-[#fed65c] rounded-b-full overflow-hidden " >
                                <div className="absolute top-0 left-0 bg-[#00715c] text-white px-4 py-6 rounded-b-full estrella">⭐ 5.0</div>
                                <img src="img/ceo.jpg" alt="About Us"className="w-full h-full object-cover"/>
                            </div>
                            
                    </div>
                
                
                    <div className='w-full px-20 transform -translate-x-1/10 flex h-full ml-10'>
                                <div >
                                    <h2 className="text-1xl mt-6 estrella text-gray-500">"We're very happy that the challegne went <br /> 
                                                                well, and we're grateful that we have a <br />
                                                                partnerin Charity Challenge whom we could <br /> 
                                                                trust to take the best possible care of our <br /> 
                                                                supporters."</h2>                                   
                                    <h4 className='text-2xl mt-3 font-bold'>Mustafa Kamal</h4>
                                    <h5 className='text-1xl text-gray-400'>Ceo, Toogle</h5>
                                </div>
                    </div>    
                
                </div>
                    <div className='flex flex-row mx-auto gap-5 mt-10 '>
                        <a href="" className='text-md font-bold px-2 py-1 hover:scale-110 transition 
                                        duration-700 ease-in-out transform hover:bg-[#f4e39f]  rounded-full'><i class="bi bi-chevron-left"></i></a>
                        <a href="" className='text-md font-bold px-2 py-1 hover:scale-110 transition 
                                        duration-700 ease-in-out transform hover:bg-[#f4e39f] rounded-full '><i class="bi bi-chevron-right "></i></a>
                    </div>
        </div>
    );
};

export { Main_Seccion5 } ;