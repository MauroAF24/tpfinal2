import React from 'react';
import './Main_Seccion1.css';

import './Main_Seccion1'
const Main_Seccion1 = () => {
    return (
        <div className="logos bg-[#00715c] p-8 text-white bg-burbujas">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div className="p-4 flex flex-row gap-2">
                        <i className="text-4xl mb-2"><img src="img/manoscorazon.png" alt="" className='h-20 invert' /></i>
                            <div className='mt-5 flex flex-col gap-2'>
                            <p className="text-3xl font-bold mr-16 iconos">985+</p>
                            <p className='texto'>Donation Received</p>
                            </div>
                    </div>
                    <div className="p-4 flex flex-row gap-2">
                        <i className="text-4xl mb-2"><img src="img/box.png" alt="" className='h-20 invert' /></i>
                        <div className='mt-5 flex flex-col gap-2'>
                            <p className="text-3xl font-bold mr-8 iconos">$10 M</p>
                            <p className='texto'>Money Donated</p>
                        </div>
                    </div>
                    <div className="p-4 flex flex-row gap-2">
                        <i className="text-4xl mb-2"><img src="img/megaphone.png" alt="" className='h-20 invert' /></i>
                        <div className='mt-5 flex flex-col gap-2'>
                            <p className="text-3xl font-bold mr-19 iconos">12+</p>
                            <p className='texto'>Active Campaigns</p>
                        </div>
                    </div>
                    <div className="p-4 flex flex-row gap-2">
                        <i className="text-4xl mb-2"><img src="img/manoflor.png" alt="" className='h-20 invert' /></i>
                        <div className='mt-5 flex flex-col gap-2'>
                            <p className="text-3xl font-bold mr-8 iconos">$60 M</p>
                            <p className='texto'>Charity in last Year</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export { Main_Seccion1 } ;