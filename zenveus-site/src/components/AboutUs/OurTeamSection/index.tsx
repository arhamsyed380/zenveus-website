
import Section from '@/components/Section'
import Card from './Card'
import { teamMembers } from '@/data/team-data'

const OurTeamSection = () => {
  return (
 
<div className='py-10'>

    <Section heading='The Brains Behind the Build' title='Our Team'>
        <p className='text-center text-base text-gray'>
        A gusto group of seasoned creatives, let’s meet & introduce our team
        </p>
        <div className='grid lg:grid-cols-3  grid-cols-1 gap-5 mt-14  justify-items-center'>
        {teamMembers.map((member, index) => (
            <Card key={index} {...member} />
        ))}
        </div>

    </Section>
</div>

  )
}

export default OurTeamSection