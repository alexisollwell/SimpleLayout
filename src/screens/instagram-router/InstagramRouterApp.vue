<script setup>
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

function goBack() {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push({ name: 'feed' })
  }
}
</script>

<template>
  <Container width="100%" height="100%" color="#0f172a">
    <Column>
      <Container
        :height="52"
        color="#1e293b"
        borderColor="#334155"
        :borderWidth="1"
        :padding="'0 16px'"
      >
        <Row mainAxisAlignment="spaceBetween" crossAxisAlignment="center">
          <Row mainAxisSize="min" crossAxisAlignment="center" :gap="10">
            <button v-if="route.name === 'post-detail'" class="back-btn" @click="goBack">
              ←
            </button>
          </Row>

        </Row>
      </Container>

      <RouterView />

      <Container
        :height="54"
        color="#1e293b"
        borderColor="#334155"
        :borderWidth="1"
        :padding="'0 16px'"
      >
        <Row mainAxisAlignment="spaceEvenly" crossAxisAlignment="center">
          <RouterLink to="/" class="nav-link" :class="{ active: route.name === 'feed' }">
            Inicio
          </RouterLink>
          <RouterLink
            to="/profile"
            class="nav-link"
            :class="{ active: route.name === 'profile' }"
          >
             Perfil
          </RouterLink>
        </Row>
      </Container>
    </Column>
  </Container>
</template>

<style scoped>
.brand {
  font-size: 1rem;
  color: #f8fafc;
}

.badge {
  font-size: 0.74rem;
  font-family: monospace;
  color: #34d399;
  background: rgba(52, 211, 153, 0.14);
  border: 1px solid rgba(52, 211, 153, 0.35);
  padding: 4px 10px;
  border-radius: 999px;
}

.back-btn {
  background: #334155;
  color: #f8fafc;
  border: 1px solid #475569;
  border-radius: 6px;
  padding: 5px 10px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}

.nav-link {
  text-decoration: none;
  color: #94a3b8;
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 0.86rem;
  font-weight: 600;
}

.nav-link.active {
  color: #34d399;
  background: rgba(52, 211, 153, 0.12);
}
</style>
