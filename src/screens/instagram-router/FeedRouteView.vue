<script setup>
import { useRouter } from 'vue-router'
import { POSTS } from '../../data/instagramData'
import FeedScreen from '../instagram/FeedScreen.vue'

const router = useRouter()

function openPost(post) {
  router.push({ name: 'post-detail', params: { id: post.id } })
}

function openProfile() {
  router.push({ name: 'profile' })
}
</script>

<template>
  <FeedScreen :posts="POSTS" @select-post="openPost" @open-profile="openProfile" />
</template>
