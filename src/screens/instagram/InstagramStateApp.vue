<script setup>
import { ref } from 'vue'
import { POSTS, USER_PROFILE } from '../../data/instagramData'
import FeedScreen from './FeedScreen.vue'
import PostDetailScreen from './PostDetailScreen.vue'
import ProfileScreen from './ProfileScreen.vue'

const currentScreen = ref('feed') // 'feed','detail', 'profile'
const previousScreen = ref('feed')
const selectedPost = ref(null)

function openPost(post) {
  previousScreen.value = currentScreen.value
  selectedPost.value = post
  currentScreen.value = 'detail'
}

function goToFeed() {
  currentScreen.value = 'feed'
}

function goToProfile() {
  currentScreen.value = 'profile'
}

function goBack() {
  currentScreen.value = previousScreen.value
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
            <button v-if="currentScreen === 'detail'" class="back-btn" @click="goBack">
              ←
            </button>
          </Row>

        </Row>
      </Container>

      <FeedScreen
        v-if="currentScreen === 'feed'"
        :posts="POSTS"
        @select-post="openPost"
        @open-profile="goToProfile"
      />

      <PostDetailScreen
        v-else-if="currentScreen === 'detail'"
        :post="selectedPost"
        @open-profile="goToProfile"
        @back="goBack"
      />

      <ProfileScreen
        v-else
        :profile="USER_PROFILE"
        :posts="POSTS"
        @select-post="openPost"
      />

      <Container
        :height="54"
        color="#1e293b"
        borderColor="#334155"
        :borderWidth="1"
        :padding="'0 16px'"
      >
        <Row mainAxisAlignment="spaceEvenly" crossAxisAlignment="center">
          <button
            class="nav-btn"
            :class="{ active: currentScreen === 'feed' }"
            @click="goToFeed"
          >
            Inicio
          </button>
          <button
            class="nav-btn"
            :class="{ active: currentScreen === 'profile' }"
            @click="goToProfile"
          >
            Perfil
          </button>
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
  color: #fbbf24;
  background: rgba(251, 191, 36, 0.14);
  border: 1px solid rgba(251, 191, 36, 0.35);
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

.nav-btn {
  background: transparent;
  color: #94a3b8;
  border: none;
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
}

.nav-btn.active {
  color: #38bdf8;
  background: rgba(56, 189, 248, 0.12);
}
</style>
