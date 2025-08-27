import Image from 'next/image'
import React, { useMemo } from 'react'
import Search from '../../public/images/search.svg'
import CardItem from "@/components/CardItem"
import Icon1 from '../../public/images/Icons/paint.svg'
import Icon2 from '../../public/images/Icons/image.svg'
import Icon3 from '../../public/images/Icons/cv.svg'
import Icon4 from '../../public/images/Icons/chat.svg'
import Arrow from "../../public/images/downArrow.png"


const allCards = [
    {
        id: 1,
        title: "Blogs y artículos",
        description: "Crea contenido detallado y valioso para tu blog...",
        icon: "/images/creative/blogging.svg",
        likes: 20,
        bgColor: "#ffffff",
        textColor: "#000000",
        iconBg: "#f2eaff",
        roles: ["Blogger", "SEO"],
        category: 'selected',
        isFavorite: true,
        createdByUser: false,
    },
    {
        id: 2,
        title: "Generador de Imágenes",
        description: "Crea imágenes profesionales para tu marca...",
        icon: "/images/creative/image.svg",
        likes: 10,
        bgColor: "#ffffff",
        textColor: "#000000",
        iconBg: "#f2eaff",
        roles: ["Copiar escritor"],
        category: 'general',
        isFavorite: false,
        createdByUser: true,
    },
    {
        id: 3,
        title: "Email Marketing",
        description: "Diseña correos efectivos...",
        icon: "/images/creative/email-marketing.svg",
        likes: 30,
        bgColor: "#ffffff",
        textColor: "#000000",
        iconBg: "#f2eaff",
        roles: ["Gerente comunitario"],
        category: 'selected',
        isFavorite: true,
        createdByUser: false,
    },
    {
        id: 4,
        title: "Email Marketing",
        description: "Diseña correos efectivos...",
        icon: "/images/creative/email-marketing.svg",
        likes: 30,
        bgColor: "#ffffff",
        textColor: "#000000",
        iconBg: "#f2eaff",
        roles: ["Gerente comunitario"],
        category: 'selected',
        isFavorite: true,
        createdByUser: false,
    },
    {
        id: 5,
        title: "Email Marketing",
        description: "Diseña correos efectivos...",
        icon: "/images/creative/email-marketing.svg",
        likes: 20,
        bgColor: "#ffffff",
        textColor: "#000000",
        iconBg: "#f2eaff",
        roles: ["Gerente comunitario"],
        category: 'selected',
        isFavorite: true,
        createdByUser: false,
    },
    {
        id: 6,
        title: "Email Marketing",
        description: "Diseña correos efectivos...",
        icon: "/images/creative/email-marketing.svg",
        likes: 30,
        bgColor: "#ffffff",
        textColor: "#000000",
        iconBg: "#f2eaff",
        roles: ["Gerente comunitario"],
        category: 'selected',
        isFavorite: true,
        createdByUser: false,
    }
    // Add more card objects here
]

const Content = ({ selectedRoles, searchQuery, setSearchQuery, sortBy, setSortBy, activeTab, setActiveTab }) => {
    const filteredCards = useMemo(() => {
        return allCards
            .filter(card => {
                const matchesSearch = card.title.toLowerCase().includes(searchQuery.toLowerCase())
                const matchesRole = selectedRoles.length === 0 || card.roles?.some(role => selectedRoles.includes(role))

                const matchesTab = (() => {
                    switch (activeTab) {
                        case 'Todo':
                            return true
                        case 'Seleccionado para ti':
                            return card.category === 'selected'
                        case 'Tus favoritos':
                            return card.isFavorite
                        case 'Creado por ti':
                            return card.createdByUser
                        default:
                            return true
                    }
                })()

                return matchesSearch && matchesRole && matchesTab
            })
            .sort((a, b) => {
                if (sortBy === 'likes') return b.likes - a.likes
                return 0
            })
    }, [searchQuery, selectedRoles, activeTab, sortBy])

    return (
        <div className='w-full flex flex-col'>

            <div className='lg:flex items-center justify-between border-b-1 border-[rgb(0,0,0,8%)] pb-[28px] pt-[10px]'>
                <h3 className='text-[23px] mb-0 font-poppins font-extrabold!'>Elija una plantilla</h3>
                <div className="grid lg:flex lg:grid-cols-3 grid-cols-2 gap-[21px] lg:mt-0 mt-3">
                
                    <div className="order-1 lg:order-none col-span-2 lg:col-span-1 bg-white border border-[rgb(0,0,0,16%)] py-[10px] text-[14px] px-[13px] rounded-[12px] flex items-center">
                        <Image src={Search} alt="Search" width={15} height={15} />
                        <input
                        type="text"
                        className="ml-2 outline-none w-full"
                        placeholder="Buscar..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        />
                    </div>
                    
                    <button
                        className="order-2 inline-flex items-center lg:order-none bg-[#190034] text-white py-[10px] px-[16px] text-[14px] font-semibold! rounded-[12px]"
                        onClick={() => setSortBy("likes")}
                    >
                        Ordenar por <Image src={Arrow} alt='logo' className='invert lg:ms-2 ms-auto' width={10} height={10} />
                    </button>

                    <button className="order-3 lg:order-none bg-[#FFBB32] text-black py-[10px] px-[16px] text-[14px] font-semibold! rounded-[12px]">
                        Crear plantilla
                    </button>
                </div>
            </div>
            <div className='grid lg:grid-cols-4 grid-cols-2 items-center justify-between border-b-1 border-[rgb(0,0,0,8%)] py-[28px] gap-[15px]'>
                <button className='bg-white border-1 w-full text-black lg:px-[17px] px-[12px] lg:py-[9px] py-[9px] text-[14px] flex items-center rounded-[10px] font-semibold!'><Image src={Icon1} alt='' width={16} height={19} /><span className='block lg:text-[14px] text-center w-full text-[10px] whitespace-nowrap lg:ps-[16px] px-[7px] lg:ms-[16px] ms-[8px] border-l-1 border-[#000000]'>Oraliza la redacción</span></button>
                <button className='bg-white border-1 w-full text-black lg:px-[17px] px-[12px] lg:py-[9px] py-[9px] text-[14px] flex items-center rounded-[10px] font-semibold!'><Image src={Icon2} alt='' width={21} height={21} /><span className='block lg:text-[14px] text-center w-full text-[10px] whitespace-nowrap lg:ps-[16px] px-[7px] lg:ms-[16px] ms-[8px] border-l-1 border-[#000000]'>Crear Imagenes</span></button>
                <button className='bg-white border-1 w-full text-black lg:px-[17px] px-[12px] lg:py-[9px] py-[9px] text-[14px] flex items-center rounded-[10px] font-semibold!'><Image src={Icon3} alt='' width={21} height={21} /><span className='block lg:text-[14px] text-center w-full text-[10px] whitespace-nowrap lg:ps-[16px] px-[7px] lg:ms-[16px] ms-[8px] border-l-1 border-[#000000]'> Resumir</span></button>
                <button className='bg-white border-1 w-full text-black lg:px-[17px] px-[12px] lg:py-[9px] py-[9px] text-[14px] flex items-center rounded-[10px] font-semibold!'><Image src={Icon4} alt='' width={21} height={21} /><span className='block lg:text-[14px] text-center w-full text-[10px] whitespace-nowrap lg:ps-[16px] px-[7px] lg:ms-[16px] ms-[8px] border-l-1 border-[#000000]'>Chat</span></button>
            </div>

            <div className='mt-3'>
                <ul className='inline-flex border-b-1 lg:text-[16px] lg:text-[14px] text-[12px] border-[#E4E0EB]'>
                    {['Todo', 'Seleccionado para ti', 'Tus favoritos', 'Creado por ti'].map(tab => (
                        <li
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`cursor-pointer lg:px-[30px] px-[7px] py-[19px] 
                ${activeTab === tab ? 'text-black font-extrabold border-b-5 border-[#000000]' : 'text-[#87858B] border-b-5 border-transparent'}`}>
                            {tab}
                        </li>
                    ))}
                </ul>
            </div>

            <div className='mt-[40px] h-full overflow-y-auto'>
                <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-[32px]'>
                    {filteredCards.map((item, index) => (
                        <CardItem key={index} item={item} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Content
