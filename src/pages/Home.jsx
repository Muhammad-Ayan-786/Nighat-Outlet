import usePageTitle from '../hooks/usePageTitle'
import Hero from '../components/home/Hero'
import Manifesto from '../components/home/Manifesto'
import BridalEdit from '../components/home/BridalEdit'
import Traditions from '../components/home/Traditions'
import Jewellery from '../components/home/Jewellery'
import Ritual from '../components/home/Ritual'
import Closing from '../components/home/Closing'
import Marquee from '../components/Marquee'

const WORDS = ['Bridal Gowns', 'Lehengas', 'Sarees', 'Fine Jewellery', 'Reception', 'Johannesburg']

export default function Home() {
  usePageTitle()
  return (
    <>
      <Hero />
      <Manifesto />
      <BridalEdit />
      <Traditions />
      <Marquee items={WORDS} outline className="border-y border-line py-6 text-[clamp(3rem,9vw,8rem)] leading-[1.1]" />
      <Jewellery />
      <Ritual />
      <Closing />
    </>
  )
}
