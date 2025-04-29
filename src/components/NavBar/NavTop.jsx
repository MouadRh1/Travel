import React from 'react'
import { FaPhoneAlt } from "react-icons/fa";
import { FaTripadvisor } from "react-icons/fa";
import { TbBrandBooking } from "react-icons/tb";
import { MdEmail } from "react-icons/md";
import viator from '../../Pics/logos/viator7787.png'
export default function NavTop() {
  return (
    <div className='flex  w-full bg-[#072456] py-2 px-20 text-white justify-between'>
        <div className="phone flex items-center gap-2">
            <FaPhoneAlt className='text-green-500'/>
            <a href='tel:0612345677'>0600-00-0000</a>
        </div>
        <div className="sponsors flex items-center gap-3">
            <FaTripadvisor size={30}/> 
            <TbBrandBooking size={30}/> {/*lien/*}
            {/* <img src={viator} alt="" className='w-20' /> */}
        </div>
        <div className="email flex items-center gap-2">
            <MdEmail/>
            <a href='mailto:contact@gmail.com'>contact@gmail.com</a>
        </div>
    </div>
  )
}
