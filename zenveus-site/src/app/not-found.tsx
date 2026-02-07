import Container from '@/components/Container'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import Button from '../components/Button'
import Arrow from '@/components/icons/Arrow'

function notFound() {
  return (
    
  
    <Container>
      <div className="grid lg:grid-cols-2 gap-4 items-center min-h-screen mt-[2rem] mb-[1rem]">
        {/* Left Column - 404 Image */}
        <div className="flex flex-col items-center ">
          <div className="relative w-full max-w-[400px]">
            <Image src="\images\404\404.png" alt="404" width={400} height={200} className="w-full h-auto" priority />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-center mt-[-40px] mb-2">This page ghosted us</h2>
          <p className="text-gray-400 text-sm md:text-base text-center max-w-[400px] mb-6">
            We pushed to production... but something didn’t deploy. Let’s reroute you to something that actually exists.
          </p>
          <Link href="/" >
            <Button variant="transparent" icon={Arrow}>
              Back to Homepage
            </Button>
          </Link>
          
        </div>

        {/* Right Column - Character Image */}
        <div className="flex justify-center lg:justify-end items-center h-[80vh]">
          <div className="relative w-full lg:w-[50vw] h-full bg-primary-gray rounded-3xl overflow-hidden">
            <Image
              src="\images\404\oops.png"
              alt="404 Character"
              fill
              style={{ objectFit: "contain" }}
              className="p-6 pt-44"
              priority
            />
          </div>
        </div>
      </div>
    </Container>
  )
}

export default notFound






 