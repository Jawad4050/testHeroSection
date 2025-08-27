import React from 'react'
import Arrow from "../../public/images/arrowRight.svg"
import Icon from "../../public/images/imageGenerate/image.svg"
import Mockup from "../../public/images/imageGenerate/mockup.svg"
import Image from 'next/image'

const AIImageGenerator = () => {
  return (
    <div className='lg:flex items-center py-[80px] lg:px-[180px] bg-[url(/images/hero/bgLines.svg)] bg-cover bg-center'>
      <div className='lg:w-[40%] lg:pe-[70px] lg:pe-[90px] lg:ps-0 px-[40px]'>
        <div className='bg-[#F1EFF8] mb-[25px] w-[74px] h-[74px] rounded-full flex items-center justify-center'>
          <Image src={Icon} alt='' width={33} height={33} />
        </div>
        <h3 className='text-[30px] mb-[20px] font-madimi'>Generador de Imágenes con IA</h3>
        <p className='text-[16px] mb-[31px]'>Crea Imagenes impresionantes para tu marketing en segundos. Solo describe o que necesitas v nuestra A hara e restc</p>
        <div className='lg:w-fit'>
          <button className='py-[17px] hover:underline font-semibold! w-full flex items-center lg:gap-[65px] text-white px-[20px] lg:text-[17px] text-[13px] rounded-[13px] bg-[#1C0038] hover:bg-black'>Crear imágenes ahora<Image src={Arrow} width={22} height={22} alt="" className="ms-auto  text-end" /></button>
          <button className='py-[17px] hover:underline font-semibold! w-full flex items-center lg:gap-[65px] px-[20px] lg:text-[17px] text-[13px] rounded-[13px] text-[#000000] bg-[#FFBB32] hover:bg-[#ffb013] mt-[16px]'>Empezar gratis (7 dias)<Image src={Arrow} width={22} height={22} alt="" className="ms-auto invert text-end" /></button>
        </div>
      </div>
      <div className="lg:w-[60%] lg:block hidden">
        <Image src={Mockup} alt='' width={700} className='w-full h-full rounded-[20px]' height={600} />
      </div>
    </div>
  )
}

export default AIImageGenerator;