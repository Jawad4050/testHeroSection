import React from 'react'
import Image from 'next/image';
import VideoPlayer from "../components/VideoPlayer"
import ImageIcon from "../../public/images/hero/image.svg";
import File from "../../public/images/hero/cv.svg";
import Icon1 from "../../public/images/hero/camera.svg";
import Icon2 from "../../public/images/hero/calendar.svg";
import Icon3 from "../../public/images/hero/dotted.svg";
import Icon4 from "../../public/images/hero/ring.svg";
import Link from 'next/link';

const Hero = () => {
  const videoJsOptions = {
    autoplay: false,
    controls: true,
    responsive: true,
    fluid: true,
    sources: [
      {
        src: 'https://video.wixstatic.com/video/b1b239_10bf06d1e2f3451180d0a79c280ac7a7/1080p/mp4/file.mp4', // or an external URL
        type: 'video/mp4',
      },
    ],
  }
  return (
    <div className='text-center mt-[136px]'>
      <div className='relative w-[80%] mx-auto'>
        <div className='lg:block hidden'>
          <Image className='absolute left-[90px] top-[-40px]' src={Icon1} width={82} height={82} alt='' />
          <Image className='absolute left-0 bottom-[-40px]' src={Icon2} width={82} height={82} alt='' />
          <Image className='absolute right-0 top-[-40px]' src={Icon3} width={82} height={82} alt='' />
          <Image className='absolute right-[90px] bottom-[-40px]' src={Icon4} width={82} height={82} alt='' />
        </div>
        <h1 className='lg:inline-flex lg:text-[54px] text-[47px]'>AI for <span className='bg-[#1C0038] rounded-[10px] px-1 block text-[#FFBB32] relative after:absolute after:w-[74px] after:h-[64px] after:bg-[url(/images/layeredSplashes.svg)] after:right-[-40px] after:top-[-70px] after:rotate-[10deg] mx-2'>Marketing</span> Agency</h1>
        <p className='text-[20px] mt-[20px] font-![100]'>Generate text and images 10 times faster with our specialized platform <br/>for Latin America</p>
        <div className="lg:flex items-center justify-center mt-[36px]">
          <Link href="/dashboard" className='bg-[#1C0038] hover:underline font-semibold! lg:w-fit w-full text-white px-[17px] py-[13px] text-[14px] flex items-center rounded-[10px]'><Image src={File} alt='' width={16} height={19} /><span className='block ps-[16px] ms-[16px] border-l-1 border-[#FFFFFF]'>Create Content</span></Link>
          <Link href="/dashboard" className='bg-[#FFBB32] hover:underline font-semibold! lg:w-fit w-full text-black px-[17px] py-[13px] text-[14px] flex items-center rounded-[10px] lg:ms-[15px] lg:mt-0 mt-5'><Image src={ImageIcon} alt='' width={21} height={21} /><span className='block ps-[16px] ms-[16px] border-l-1 border-[#000000]'>Create Images</span></Link>
        </div>
      </div>
      <div className='mt-[80px] lg:px-[180px] lg:pb-[80px]'>
        <div className='rounded-[20px] overflow-hidden'>
          <VideoPlayer options={videoJsOptions} />
        </div>
      </div>
    </div>
  )
}

export default Hero;