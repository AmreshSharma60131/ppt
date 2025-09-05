import Link from 'next/link'
import React from 'react'

function Footer() {
    return (
        <>
            <section className='bg-blue-900 text-white p-6 text-center'>
                <nav className='space-x-4'>
                    <Link href="" className='border-r px-4'> Home</Link><Link className='border-r px-4' href=""> About Us</Link><Link className='border-r px-4' href=""> Write for Us</Link>
                    <Link href="" className='border-r px-4'> Contact Us</Link> <Link href="" className='border-r px-4'> Writing</Link> <Link href="" className='border-r px-4'> Writing</Link>
                    <Link href="" className='border-r px-4'>  Shopping</Link>  <Link href="" className='border-r px-4'> GAMING</Link>  <Link href="" className='border-r px-4'> Travel</Link>

                    <img className='ms-150 py-7' src="https://wowally.com/wp-content/uploads/2022/12/logo.png" alt="" />
                    <p>
                        Use of this web site constitute acceptance of the Terms of Use andPrivacy Policy GDPR
                        <br />© wowally.com 2023 <br />
                        Article by wowally.com All right reserved.
                    </p>
                </nav>

            </section>
        </>
    )
}

export default Footer
