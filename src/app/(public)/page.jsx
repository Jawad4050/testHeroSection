
"use client"
import React, { useRef } from 'react';
import Header from "@/components/Header"
import Hero from "@/components/Hero"

const Home = () => {
  const creativeRef = useRef(null);

  const scrollToCreative = () => {
    if (creativeRef.current) {
      creativeRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  return (
    <div>
      <div className='lg:px-[55px] px-[20px] lg:py-[35px] py-[20px] pb-[90px] bg-[url(/images/hero/bgLines.svg)] bg-cover bg-center'>
        <Header onCreativeClick={scrollToCreative} />
        <Hero />
      </div>

    </div>
  )
}

export default Home