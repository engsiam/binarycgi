import { createFileRoute } from '@tanstack/react-router'
import {
  getPlans,
  getProjects,
  getServices,
  getTestimonials,
} from '~/server/queries'
import { Hero } from '~/components/sections/hero'
import { LogoMarquee } from '~/components/sections/logo-marquee'
import { Services } from '~/components/sections/services'
import { Work } from '~/components/sections/work'
import { Process } from '~/components/sections/process'
import { Testimonials } from '~/components/sections/testimonials'
import { Pricing } from '~/components/sections/pricing'
import { StatsCta } from '~/components/sections/stats-cta'

export const Route = createFileRoute('/')({
  loader: async () => {
    const [services, projects, testimonials, plans] = await Promise.all([
      getServices(),
      getProjects(),
      getTestimonials(),
      getPlans(),
    ])
    return { services, projects, testimonials, plans }
  },
  component: Home,
})

function Home() {
  const { services, projects, testimonials, plans } = Route.useLoaderData()

  return (
    <>
      <Hero />
      <LogoMarquee />
      <Services services={services} />
      <Work projects={projects.filter((p) => p.featured)} />
      <Process />
      <Testimonials testimonials={testimonials} />
      <Pricing plans={plans} />
      <StatsCta />
    </>
  )
}
