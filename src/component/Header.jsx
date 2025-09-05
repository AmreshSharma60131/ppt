"use client"
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { IoIosSearch } from "react-icons/io";

function Header() {
    let [data, setData]=useState([])

    useEffect(()=>{
        fetch( 'https://wowally.com/wp-json/wp/v2/categories').then(a=>a.json()).then(b=>setData(b))
    },[])

    return(
    <>
      <section className='py-3 border-b'>
        <div className="container mx-auto flex justify-between items-center">
            <Link href={'/'}>
            <img src="https://wowally.com/wp-content/themes/wowally/img/logo.png" alt="" />
            </Link>

            <nav className='space-x-2 font-bold'>
               {data.map((a)=><Link href={`/category/${a.id}`}>{a.name}</Link>)}
            </nav>

            <form className='flex items-center space-x-2'>
                <FaFacebook />
                <FaTwitter />
                <input type="text" className='border rounded-[20px]' placeholder='Search' />
                <IoIosSearch />
            </form>

        </div>
      </section>
    </>
  )
}

export default Header
