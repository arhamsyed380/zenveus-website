import React from 'react';
import Container from '../Container';

function OurHiringProcess() {
  return (
    <Container>
      <div className="flex flex-col items-center justify-center min-h-screen ">
        <div className="w-full bg-primary-gray p-8 rounded-[2.8rem] shadow-lg">
          <h2 className="text-white text-2xl md:text-5xl font-bold md:text-left text-center">Our Hiring Process</h2>
          <p className="text-gray md:text-left text-center mt-2">
          No hoops. No mystery. Just a simple, human-first process to find the right fit for you and us.
          </p>
          
          {/* Desktop Image */}
          <div className="hidden md:flex justify-center mt-6">
            <img src="./images/our-hiring-process/desktop-graph.png" alt="Hiring Process Graph" className="max-w-full h-auto" />
          </div>
          
          {/* Mobile Image */}
          <div className="md:hidden flex justify-center mt-6">
            <img src="./images/our-hiring-process/mobile-graph.png" alt="Hiring Process Graph Mobile" className="max-w-full h-auto" />
          </div>
        </div>
      </div>
    </Container>
  );
}

export default OurHiringProcess;