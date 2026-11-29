<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import InteractiveWidget from '../components/InteractiveWidget.vue'

const windowWidth = ref(typeof window !== 'undefined' ? window.innerWidth : 1200)

function handleResize() {
  windowWidth.value = window.innerWidth
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})

const isLarge = computed(() => windowWidth.value >= 1024)
const isMedium = computed(() => windowWidth.value >= 640 && windowWidth.value < 1024)
</script>

<template>
  <Container width="100vw" height="100vh" color="#0f172a" :padding="12">
    <!-- PANTALLA GRANDE -->
    <Column v-if="isLarge" :gap="12">
      <Container :flex="1" color="#2563eb" :borderRadius="10" />

      <Row :flex="5" :gap="12">
        <Container :flex="1" color="#4f46e5" :borderRadius="10" />

        <Column :flex="3" :gap="12">
          <Container :flex="2" color="#10b981" :borderRadius="10" :padding="8">
            <InteractiveWidget/>
          </Container>

          <Row :flex="1" :gap="12">
            <Container :flex="1" color="#f59e0b" :borderRadius="10" />
            <Container :flex="1" color="#ec4899" :borderRadius="10" />
          </Row>
        </Column>
      </Row>
    </Column>

    <!-- PANTALLA MEDIANA -->
    <Column v-else-if="isMedium" :gap="12">
      <Container :flex="1" color="#2563eb" :borderRadius="10" />
      <Container :flex="1" color="#4f46e5" :borderRadius="10" />
      <Container :flex="3" color="#10b981" :borderRadius="10" :padding="8">
        <InteractiveWidget/>
      </Container>

      <Row :flex="2" :gap="12">
        <Container :flex="1" color="#f59e0b" :borderRadius="10" />
        <Container :flex="1" color="#ec4899" :borderRadius="10" />
      </Row>
    </Column>

    <!-- PANTALLA PEQUEÑA -->
    <Column v-else :gap="10">
      <Container :flex="1" color="#2563eb" :borderRadius="10" />
      <Container :flex="1" color="#4f46e5" :borderRadius="10" />
      <Container :flex="3" color="#10b981" :borderRadius="10" :padding="8">
        <InteractiveWidget/>
      </Container>
      <Container :flex="1" color="#f59e0b" :borderRadius="10" />
      <Container :flex="1" color="#ec4899" :borderRadius="10" />
    </Column>
  </Container>
</template>
