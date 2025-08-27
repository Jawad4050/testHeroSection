import React from 'react'
import Image from 'next/image'
import logo from "../../public/images/logo.svg"
import Flash from "../../public/images/flash.png"
import Profile from "../../public/images/creative/img2.svg"
import Icon from "../../public/images/downArrow.png"

const TopNav = () => {
    return (
        <div className='flex items-center justify-between p-4'>
            <div>
                <Image src={logo} alt='logo' width={100} height={35} />
            </div>
            <div className='flex items-center'>
                <button className='border-1 border-[#E9EAED] rounded-[6px] flex items-center gap-3 p-[7px] px-[11px]'>
                    <Image src={Flash} alt='logo' width={10} height={10} />
                    <span className='block text-[14px]'>Application</span>
                    <Image src={Icon} alt='logo' width={10} height={10} />
                </button>
                <button className='border-1 border-[#E9EAED] rounded-[6px] flex items-center gap-3 ms-5 p-[4px] px-[11px]'>
                    <div className='w-[27px] h-[27px] flex items-center justify-center rounded-full overflow-hidden'>
                        <Image src={Profile} alt='logo' width={140} height={140} className='w-full h-full object-cover' />
                    </div>
                    <Image src={Icon} alt='logo' width={10} height={10} />
                </button>
            </div>
        </div>
    )
}

export default TopNav