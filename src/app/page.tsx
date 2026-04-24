import Hero from '@/components/sections/Hero'
import CredibilityBar from '@/components/sections/CredibilityBar'
import FeaturedProjects from '@/components/sections/FeaturedProjects'
import ConsultantDifference from '@/components/sections/ConsultantDifference'
import RenderGallery from '@/components/sections/RenderGallery'
import HomeContactForm from '@/components/sections/HomeContactForm'
import CTABanner from '@/components/sections/CTABanner'
 
export default function HomePage() {
  return (
    <>
      <Hero />
      <CredibilityBar />
      <FeaturedProjects />
      <ConsultantDifference />
      <RenderGallery />       {/* replaces <Testimonials /> */}
      <HomeContactForm />     {/* new contact form above footer CTA */}
      <CTABanner />
    </>
  )
}