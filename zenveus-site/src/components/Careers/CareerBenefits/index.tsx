
"use client"
import { careerBenefits } from '@/data/career-benefits';
import Section from '../../Section';
import Card from '../../WhyUs/Card';
const CareerBenefits = () => {
  
  return (
    <div>

   <Section title="Company Benefits" heading="If you’re smart, hungry, and allergic to corporate BS — you might just belong at Zenveus">
    <div className='grid grid-cols-3 gap-2.5 lg:gap-5 mt-10'>

     {careerBenefits.map((careerBenefit, idx) => (
         <Card {...careerBenefit} alignment='center' shape='circle' key={idx}  />
        ))}
        </div>
   </Section>
    </div>
  )
}

export default CareerBenefits