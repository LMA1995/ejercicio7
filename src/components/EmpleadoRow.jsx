import React from 'react';
import EmpleadoAvatar from './EmpleadoAvatar';

const EmpleadoRow = ({empleado}) => {
    return (
      <div className="d-flex align-items-center border p-2 mb-2">
      <EmpleadoAvatar pic={empleado.pic} />
      
      <div className="ms-3">
        <h5>{empleado.fullName}</h5>
        <p className="mb-0">{empleado.title}</p>
        <small>{empleado.department}</small>
      </div>
    </div>
    );
};

export default EmpleadoRow;