"use client"
import React, { useState } from 'react'
import home from "../../public/images/headerIcon/home.svg";
import Features from "../../public/images/headerIcon/building.svg";
import Prices from "../../public/images/headerIcon/file.svg";
import Image from 'next/image';
import Link from 'next/link';
import { IoMenu, IoClose } from "react-icons/io5";

const Header = ({ onCreativeClick }) => {

  const [menu, setMenu] = useState(false);

  return (
    <div className='flex items-center w-full relative'>
      <div className='w-[300px]'>
        <Link href="/" className='font-bold text-2xl'>Logo</Link>
      </div>
      <div className='lg:hidden block ms-auto'>
        <div className='text-[40px] text-end'>
          {menu === false ? <IoMenu onClick={() => (setMenu(true))} /> : <IoClose onClick={() => (setMenu(false))} />}
        </div>
      </div>
      <div className={`lg:flex ${menu === false ? "hidden" : "block"} items-center lg:w-full w-[100%] lg:bg-transparent bg-[#F4F4F4] lg:relative absolute lg:p-0 p-5 lg:left-0 left-[1px] lg:top-0 top-[50px] z-[9999] `}>
        <div className='lg:bg-[#F4F4F4] mx-auto lg:border-1 text-[14px] lg:flex mx-auto items-center justify-center text-black border-[rgb(0,0,0,10%)] py-[12px] lg:px-[29px] rounded-[10px]'>
          <Link href="/" className='flex items-center hover:underline border-[rgb(0,0,0,20%)] lg:border-r-1 gap-[10px] lg:pe-[30px] lg:mb-0 mb-5'><Image src={home} alt='' width={19} height={19} />Home</Link>
          <button  className='flex items-center hover:underline border-[rgb(0,0,0,20%)] lg:border-r-1 gap-[10px] lg:px-[30px] lg:mb-0 mb-5' onClick={onCreativeClick}><Image src={Features} alt='' width={19} height={19} />About</button>
          <Link href="https://www.dupla.ai/precio" className='flex items-center hover:underline gap-[10px] lg:ps-[30px] lg:mb-0 mb-4' ><Image src={Prices} alt='' width={19} height={19} />Contact</Link>
        </div>
        <div className='lg:w-[300px] w-full flex items-center text-center'>
          <Link href="/sign-in" className='block font-semibold! hover:underline lg:w-fit w-full border border-[#1C0038] whitespace-nowrap bg-white hover:bg-[#fafafa] rounded-[10px] text-[14px] px-[16px] py-[12px]'>Sign In</Link>
          <Link href="/sign-up" className='block font-semibold! hover:underline lg:w-fit w-full border border-[#1C0038] whitespace-nowrap hover:bg-[#040007] rounded-[10px] ms-[15px] bg-[#1C0038] text-white text-[14px] px-[16px] py-[12px]'>Sign Up</Link>
        </div>
      </div>
    </div>
  )
}

export default Header