<script setup>
import { ref } from 'vue'
import InstagramStateApp from './screens/instagram/InstagramStateApp.vue'
import InstagramRouterApp from './screens/instagram-router/InstagramRouterApp.vue'
import ResponsiveScreen from './screens/ResponsiveScreen.vue'
import DemoScreen from './screens/DemoScreen.vue'

const version = ref('router')//router o router
</script>

<template>
  <Container width="100vw" height="100vh" color="#020617">
    <Column>
      <Container :flex="1">
        <InstagramStateApp v-if="version === 'state'" />
        <InstagramRouterApp v-else />
      </Container>
    </Column>
  </Container>

  <!-- <ResponsiveScreen /> -->
  <!-- <DemoScreen /> -->
</template>

<style scoped>
.mode-btn {
  background: #1e293b;
  color: #94a3b8;
  border: 1px solid #334155;
  border-radius: 999px;
  padding: 5px 14px;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
}

.mode-btn.active {
  background: rgba(251, 191, 36, 0.16);
  color: #fbbf24;
  border-color: #fbbf24;
}

.mode-btn.router.active {
  background: rgba(52, 211, 153, 0.16);
  color: #34d399;
  border-color: #34d399;
}
</style>
