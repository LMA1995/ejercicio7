import { useState } from 'react'
import EmpleadoList from './components/EmpleadoList';

function App() {
  const empleados = [
  { id: 1, fullName: "Laya Dueñas", title: "CEO", department: "Business", pic: "https://images.pexels.com/photos/17734004/pexels-photo-17734004.jpeg" },
  { id: 2, fullName: "Astryd Vallés", title: "CMO", department: "Marketing", pic: "https://images.pexels.com/photos/16778616/pexels-photo-16778616.jpeg" },
   { id: 3, fullName: "Shantell Meza", title: "CFO", department: "Business", pic: "https://media.istockphoto.com/id/1552881556/photo/tablet-designer-and-serious-woman-research-in-business-startup-office-at-night-on-deadline.jpg?s=1024x1024&w=is&k=20&c=MCaIMSopkBzpNIGlisIEcgTQrYkVTedkXmVCrlUZ5kY=" },
  { id: 4, fullName: "Sergio Ocampo", title: "CTO", department: "Engineering", pic: "https://images.pexels.com/photos/8192182/pexels-photo-8192182.jpeg" },
  { id: 5, fullName: "Ares Jiménez", title: "Art Director", department: "Marketing", pic: "https://images.pexels.com/photos/36619725/pexels-photo-36619725.jpeg" },
  { id: 6, fullName: "Marta Pérez", title: "Frontend Dev", department: "Engineering", pic: "https://images.pexels.com/photos/8145261/pexels-photo-8145261.jpeg" },
  { id: 7, fullName: "Ellen Balderas", title: "Digital Strategist", department: "Marketing", pic: "https://images.pexels.com/photos/5668875/pexels-photo-5668875.jpeg" },
  { id: 9, fullName: "Bernard Jung", title: "DevOps Engineer", department: "Engineering", pic: "https://images.pexels.com/photos/9128927/pexels-photo-9128927.jpeg" },
];

  return (
    <>
    <h1 className='text-center'>Lista de empleados</h1>
      <EmpleadoList empleados={empleados}></EmpleadoList>
   
    </>
  )
}

export default App
