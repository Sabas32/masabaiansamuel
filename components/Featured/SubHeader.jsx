import React from 'react'

const SERVICES = [
  {
    title: 'Frontend Engineering',
    body:
      'Building clear, responsive product interfaces with React, Next.js, and scalable frontend systems.',
  },
  {
    title: 'UI/UX Design',
    body:
      'Turning product requirements into usable interfaces with strong visual hierarchy and thoughtful interaction.',
  },
  {
    title: 'Product Delivery',
    body:
      'Leading delivery from reference and scope through implementation, refinement, and release.',
  },
  {
    title: 'Mobile Applications',
    body:
      'Extending product experiences across web and mobile with Flutter and Firebase.',
  },
]

const SubHeader = () => {
  return (
    <div className='min-w-0 lg:pt-[1.4vw]'>
      <div className='mx-auto flex max-w-prose flex-col gap-3 text-center text-base leading-relaxed md:gap-4 md:text-xl lg:max-w-none lg:text-left lg:leading-snug xl:gap-5 xl:text-2xl'>
        <p>
          Masaba Ian Samuel is a COO and frontend developer building polished digital products across web and mobile.
        </p>
        <p>
          He combines product thinking, interface design, and practical engineering to deliver clear, scalable experiences.
        </p>
      </div>

      <div className='about-inline-services mt-8 md:mt-12'>
        <div className='about-inline-services__head'>
          <span className='about-inline-services__label'>SERVICES</span>
        </div>
        <div className='about-inline-services__grid'>
          {SERVICES.map((service) => (
            <article key={service.title} className='about-inline-services__item'>
              <h4>{service.title}</h4>
              <p>{service.body}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SubHeader
