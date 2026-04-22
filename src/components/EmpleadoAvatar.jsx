import React from 'react';

const EmpleadoAvatar = ({pic}) => {
    return (
        
              <img
      src={`${pic}`}
      alt="avatar"
      className="rounded-circle"
      width="50"
    />
        
    );
};

export default EmpleadoAvatar;