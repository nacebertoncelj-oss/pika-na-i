import { DarilniBon } from '@/components/sections/DarilniBon'
import { Galerija } from '@/components/sections/Galerija'
import { Hero } from '@/components/sections/Hero'
import { KakoDoNasIzsek } from '@/components/sections/KakoDoNasIzsek'
import { Mnenja } from '@/components/sections/Mnenja'
import { ONas } from '@/components/sections/ONas'
import { StoritvePregled } from '@/components/sections/StoritvePregled'
import { Zakaj } from '@/components/sections/Zakaj'

export default function Domov() {
  return (
    <>
      <Hero />
      <Zakaj />
      <StoritvePregled />
      <ONas />
      <Galerija />
      <DarilniBon />
      <Mnenja />
      <KakoDoNasIzsek />
    </>
  )
}
