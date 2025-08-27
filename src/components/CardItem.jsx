import Image from "next/image";
import { FaRegHeart } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import { FaShareNodes } from "react-icons/fa6";
import { IoStatsChart } from "react-icons/io5";

const CardItem = ({ item }) => {
  const { icon, title, description, image, bgColor, textColor, likes,iconBg } = item;

  return (
    <div
      className={`py-[25px] px-[25px] flex flex-col text-start rounded-[23px]`}
      style={{ backgroundColor: bgColor }}
    >
      <div className="mb-auto">
        <div className="flex items-center">
          <div className={` w-[64px] h-[64px] rounded-full flex items-center justify-center`} style={{ backgroundColor: iconBg }}>
            {icon && <Image src={icon} alt="" width={28} height={28} />}
          </div>
          <div className="ms-auto">
            <span className="text-[110px] block leading-[90px] opacity-[0.3] tracking-[-0.2] font-bayon" style={{ color: iconBg }}>0{item.id}</span>
          </div>
        </div>

        <h5 className={`text-[23px] mb-[4px] mt-[20px] font-madimi pe-[60px]`} style={{ color: textColor }} >{title}</h5>
        <p className={`text-[16px] opacity-[0.7]`} style={{ color: textColor }} >{description}</p>

        {image && (
          <div className="rounded-[23px] mt-[25px] overflow-hidden">
            <Image
              src={image}
              alt=""
              width={345}
              height={237}
              className="object-cover w-full mt-auto"
            />
          </div>
        )}
        </div>

      {likes && (
        <div className="flex items-end mt-[40px] text-[#9DA3AE] font-semibold">
          <div className="flex items-end gap-[10px] text-[18px] leading-[16px]">
            <FaRegHeart /> <span className="flex items-end leading-[16px]">49</span>
          </div>
          <div className="text-[18px] leading-[16px] ms-8">
            <FaStar />
          </div>
          <div className="text-[18px] leading-[16px] ms-auto">
            <FaShareNodes />
          </div>
          <div className="flex items-end gap-[10px] text-[18px] leading-[16px] ms-6">
            <IoStatsChart /> <span className="flex items-end leading-[16px]">492123</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default CardItem;
