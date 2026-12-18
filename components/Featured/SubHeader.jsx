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

const WORK_CONTEXT = [
  {
    company: 'ISCC',
    role: 'Product & Frontend Delivery',
    body:
      'Building and refining learner, admin, and school-facing experiences by turning evolving product requirements into reliable, responsive interfaces.',
  },
  {
    company: 'Tak Kinship',
    role: 'COO & Head Frontend Developer',
    body:
      'Leading product delivery, frontend direction, and UI quality across client and product work from scope through release.',
  },
]

const TECH_STACK = [
  {
    label: 'Frontend',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS', 'Responsive Design', 'UI/UX', 'Component Systems'],
  },
  {
    label: 'Motion & Tools',
    items: ['Framer Motion', 'GSAP', 'React Spring', 'Three.js', 'React Three Fiber', 'Lenis', 'Git', 'GitHub'],
  },
  {
    label: 'Backend',
    items: ['Django', 'Python', 'SQL', 'PostgreSQL'],
  },
]

const SubHeader = () => {
  return (
    <div className='min-w-0 lg:pt-[1.4vw]'>
      <div className='mx-auto flex max-w-prose flex-col gap-3 text-center text-base leading-relaxed md:gap-4 md:text-xl lg:max-w-none lg:text-left lg:leading-snug xl:gap-5 xl:text-2xl'>
        <p>
          Masaba Ian Samuel is a COO and frontend developer building polished digital products across web and mobile, with a primary focus on frontend experience and interface quality.
        </p>
        <p>
          He also works across backend systems when a product needs it, combining product thinking, interface design, and practical engineering to deliver clear, scalable experiences.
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

      <div className='about-inline-services mt-8 md:mt-12'>
        <div className='about-inline-services__head'>
          <span className='about-inline-services__label'>WHERE I WORK</span>
        </div>
        <div className='about-inline-services__grid'>
          {WORK_CONTEXT.map((work) => (
            <article key={work.company} className='about-inline-services__item'>
              <h4>{work.company}</h4>
              <p className='!mt-2 !text-[0.7em] !font-semibold !uppercase !tracking-[0.12em] !opacity-60'>
                {work.role}
              </p>
              <p>{work.body}</p>
            </article>
          ))}
        </div>
      </div>

      <div className='about-inline-services mt-8 md:mt-12'>
        <div className='about-inline-services__head'>
          <span className='about-inline-services__label'>TECHNICAL STACK</span>
        </div>
        <div className='tech-stack-compact'>
          {TECH_STACK.map((group) => (
            <article key={group.label} className='tech-stack-compact__group'>
              <h4>{group.label}</h4>
              <p>{group.items.join(' · ')}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SubHeader
