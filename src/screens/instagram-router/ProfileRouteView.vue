<script setup>
import { useRouter } from 'vue-router'
import { POSTS, USER_PROFILE } from '../../data/instagramData'
import ProfileScreen from '../instagram/ProfileScreen.vue'

const router = useRouter()

function openPost(post) {
  router.push({ name: 'post-detail', params: { id: post.id } })
}
</script>

<template>
  <ProfileScreen :profile="USER_PROFILE" :posts="POSTS" @select-post="openPost" />
</template>
