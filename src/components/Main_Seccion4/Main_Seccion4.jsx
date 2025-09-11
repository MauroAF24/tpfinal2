import React from 'react';
import './Main_Seccion4'
import './Main_Seccion4.css'

const Main_Seccion4= () => {
    return (
        <div className="bg-[#f8f4e8] py-16 px-10">
            <div className="max-w-6xl mx-auto">
            {/* Título */}
                <h2 className="text-6xl font-bold text-center mb-12">Our Team</h2>
                    <hr className="w-20 border-t-2 border-gray-400 mx-auto mb-12" />

                {/* Contenedor de los miembros del equipo */}
            <div className="flex flex-wrap justify-center gap-8">
            {/* Miembro 1 */}
            <div className="flex flex-col items-center text-center">
                <div className="relative w-48 h-48">
                    <div className="absolute inset-0 bg-yellow-300 rounded-full -z-10 -bottom-2"></div>
                    <img
                        src="https://randomuser.me/api/portraits/women/44.jpg"
                        alt="Lily Gomez"
                        className="w-40 h-40 rounded-full object-cover mx-auto relative z-10 border-4 border-white"
                        />
                    </div>
                    <h3 className="text-xl font-bold mt-4">Lily Gomez</h3>
                    <p className="text-gray-500">Founder</p>
            </div>

                {/* Miembro 2 */}
            <div className="flex flex-col items-center text-center">
                <div className="relative w-48 h-48">
                    <div className="absolute inset-0 bg-green-600 rounded-full -z-10 -bottom-2"></div>
                    <img
                    src="https://randomuser.me/api/portraits/men/32.jpg"
                    alt="Dm Lincoln"
                    className="w-40 h-40 rounded-full object-cover mx-auto relative z-10 border-4 border-white"
                />
            </div>
            <h3 className="text-xl font-bold mt-4">Dm Lincoln</h3>
            <p className="text-gray-500">Co-Founder</p>
          </div>

          {/* Miembro 3 */}
          <div className="flex flex-col items-center text-center">
            <div className="relative w-48 h-48">
              <div className="absolute inset-0 bg-yellow-300 rounded-full -z-10 -bottom-2"></div>
              <img
                src="https://randomuser.me/api/portraits/women/68.jpg"
                alt="Serena Mei"
                className="w-40 h-40 rounded-full object-cover mx-auto relative z-10 border-4 border-white"
              />
            </div>
            <h3 className="text-xl font-bold mt-4">Serena Mei</h3>
            <p className="text-gray-500">Manager</p>
          </div>

          {/* Miembro 4 */}
          <div className="flex flex-col items-center text-center">
            <div className="relative w-48 h-48">
              <div className="absolute inset-0 bg-green-600 rounded-full -z-10 -bottom-2"></div>
              <img
                src="https://randomuser.me/api/portraits/men/66.jpg"
                alt="Abdel Latif"
                className="w-40 h-40 rounded-full object-cover mx-auto relative z-10 border-4 border-white"
              />
            </div>
            <h3 className="text-xl font-bold mt-4">Abdel Latif</h3>
            <p className="text-gray-500">Supervisor</p>
          </div>
        </div>
      </div>
    </div>
    );
};

export { Main_Seccion4 } ;