import React from 'react'
import Heading from '../../Heading'

interface StatsShowProps {
  number: string
  text: string
  isVertical?: boolean
}

const StatsShow: React.FC<StatsShowProps> = ({ number, text, isVertical = false }) => {
  return (
    <div className={`flex items-start ${isVertical ? 'flex-row' : 'flex-col'} gap-x-4 ${
      isVertical ? 'border-b py-7 last:border-b-0' : 'border-b border-r-0 lg:border-b-0 lg:border-r last:border-r-0'
    } border-secondary-gray`}>
      <Heading className={`text-primary text-4xl lg:text-6xl font-bold ${isVertical ? 'w-1/3' : 'w-1/2 lg:w-full'}`}>
        {number}
      </Heading>
      <p className={`text-gray text-sm font-semibold lg:text-lg ${isVertical ? 'max-w-14 lg:max-w-32 ' : 'w-1/2 lg:w-full'} lg:pe-12`}>
        {text}
      </p>
    </div>
  )
}

export default StatsShow
