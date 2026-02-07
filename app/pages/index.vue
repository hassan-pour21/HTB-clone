<script setup>
useSeoMeta({
  title: 'Learn Cybersecurity | Hack The Box',
  description: 'Hands-on labs and guided learning paths.',
})
import Container from '~/components/ui/Container.vue'
import CyberGrid from '~/components/landing/CyberGrid.vue'
import HeroSection from '~/components/landing/HeroSection.vue'
import StatsSection from '~/components/landing/StatsSection.vue'
import FeatureGrid from '~/components/landing/FeatureGrid.vue'
import CTASection from '~/components/landing/CTASection.vue'
import LabsShowcase from '~/components/landing/LabsShowcase.vue'
import Testimonials from '~/components/landing/Testimonials.vue'
</script>
<template>
  <Container>
  <CyberGrid />
  <HeroSection />
  <StatsSection />
  <FeatureGrid />
  <CTASection />
  </Container>
  <LabsShowcase />
  <Testimonials />
  
</template>
