import React from 'react';
import EmpleadoRow from './EmpleadoRow';

const EmpleadoList = ({empleados}) => {
    return (
        <div className='container'>
            {
                empleados.map((empleado) =>(<EmpleadoRow key={empleado.id} empleado={empleado}/>))
            }
            
        </div>
    );
};

export default EmpleadoList;