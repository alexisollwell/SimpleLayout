<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { POSTS } from '../../data/instagramData'
import PostDetailScreen from '../instagram/PostDetailScreen.vue'

const route = useRoute()
const router = useRouter()

const currentPost = computed(() => {
  const id = Number(route.params.id)
  return POSTS.find((item) => item.id === id) || null
})

function openProfile() {
  router.push({ name: 'profile' })
}

function goBack() {
  router.push({ name: 'feed' })
}
</script>

<template>
  <PostDetailScreen :post="currentPost" @open-profile="openProfile" @back="goBack" />
</template>
