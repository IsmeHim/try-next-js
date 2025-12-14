import Link from 'next/link'
import React from 'react'

const aboutePage = () => {
  return (
    <div className='p-8'>
        <div className='max-w-4xl mx-auto'>
        <h1 className='text-4xl font-bold mb-4'>About Us</h1>
        <p className='text-lg mb-6'>
            Welcome to our website! We are dedicated to providing you with the best content and resources.
        </p>
        <Link href="/" className='text-blue-500 underline mb-6 inline-block'>
            ← Back to Home
        </Link>
        <h2 className='text-2xl font-semibold mb-3'>Our Mission</h2>
        <p className='text-lg mb-6'>
            Our mission is to empower individuals through knowledge and innovation. We strive to create a platform that fosters learning and growth.
        </p>
        <h2 className='text-2xl font-semibold mb-3'>Contact Us</h2>
        <p className='text-lg'>
            If you have any questions or would like to get in touch, please feel free to reach out via our contact page.
        </p>
        </div>
    </div>
  )
}

export default aboutePage