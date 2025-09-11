import React from 'react';
import './Main_Seccion1.css';

import './Main_Seccion1'
const Main_Seccion1 = () => {
    return (
        <div className="logos bg-[#00715c] p-8 text-white bg-burbujas">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div className="p-4 ">
                        <i className="text-4xl mb-2"><img src="img/manoscorazon.png" alt="" className='h-20' /></i>
                            <p className="text-3xl font-bold">985+</p>
                            <p className='texto'>Donation Received</p>
                    </div>
                    <div className="p-4">
                        <i className="text-4xl mb-2"></i>
                            <p className="text-3xl font-bold">$10 M</p>
                            <p className='texto'>Money Donated</p>
                    </div>
                    <div className="p-4">
                        <i className="text-4xl mb-2"></i>
                            <p className="text-3xl font-bold">12+</p>
                            <p className='texto'>Active Campaigns</p>
                    </div>
                    <div className="p-4">
                        <i className="text-4xl mb-2"></i>
                            <p className="text-3xl font-bold">$60 M</p>
                            <p className='texto'>Charity in last Year</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export { Main_Seccion1 } ;