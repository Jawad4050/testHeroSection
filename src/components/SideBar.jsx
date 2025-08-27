import React from 'react'

const roles = [
  "Gerente comunitario", "Blogger", "Copiar escritor", "Escritor de contenido",
  "SEO", "Escritor de currículum", "Alumno", "Maestro", "Escritor"
]
const Objetivo = [
    "Blog de generación de contenido para empresas", "Blog de generación de contenido para empresas", "Blog de generación de contenido para empresas", "Blog de generación de contenido para empresas", "Blog de generación de contenido para empresas", "Blog de generación de contenido para empresas", 
]

const SideBar = ({ selectedRoles, setSelectedRoles }) => {
  const handleToggle = (role) => {
    if (selectedRoles.includes(role)) {
      setSelectedRoles(selectedRoles.filter(r => r !== role))
    } else {
      setSelectedRoles([...selectedRoles, role])
    }
  }

  return (
    <div className='lg:block hidden h-full bg-[#13033C] rounded-[20px] text-white overflow-auto w-[400px] py-[22px] px-[34px]'>
      <div>
        <h2 className='font-poppins font-bold! pb-[16px] mb-[22px] text-[16px] border-b-1 border-white'>Role</h2>
        <div>
          {roles.map((role, i) => (
            <div key={i} className='flex items-center mb-[12px]'>
              <input
                type="checkbox"
                checked={selectedRoles.includes(role)}
                onChange={() => handleToggle(role)}
              />
              <label className='font-poppins ms-[11px] text-[14px] block text-[rgb(255,255,255,72%)]'>{role}</label>
            </div>
          ))}
        </div>
      </div>
      <div className='mt-7'>
        <h2 className='font-poppins font-bold! pb-[16px] mb-[22px] text-[16px] border-b-1 border-white'>Objetivo</h2>
        <div>
          {Objetivo.map((role, i) => (
            <div key={i} className='flex items-start mb-[12px]'>
              <input
                type="checkbox"
                checked={selectedRoles.includes(role)}
                onChange={() => handleToggle(role)}
                className='mt-2'
              />
              <label className='font-poppins ms-[11px] text-[14px] block text-[rgb(255,255,255,72%)]'>{role}</label>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SideBar
