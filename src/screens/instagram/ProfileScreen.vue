<script setup>
defineProps({
  profile: {
    type: Object,
    required: true,
  },
  posts: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['select-post'])
</script>

<template>
  <Container :flex="1" alignment="topCenter" :padding="12" style="overflow-y: auto">
    <Column mainAxisSize="min" :gap="16" style="width: 100%; max-width: 560px; flex-shrink: 0">
      <Container
        color="#1e293b"
        borderColor="#334155"
        :borderWidth="1"
        :borderRadius="12"
        :padding="16"
        :elevation="2"
      >
        <Column mainAxisSize="min" :gap="14">
          <Row crossAxisAlignment="center" :gap="16">
            <img :src="profile.avatar" :alt="profile.name" class="profile-avatar" />

            <Row :flex="1" mainAxisAlignment="spaceAround" crossAxisAlignment="center">
              <Column mainAxisSize="min" crossAxisAlignment="center">
                <strong class="stat-num">{{ posts.length }}</strong>
                <span class="stat-label">Posts</span>
              </Column>
              <Column mainAxisSize="min" crossAxisAlignment="center">
                <strong class="stat-num">{{ profile.followers }}</strong>
                <span class="stat-label">Seguidores</span>
              </Column>
              <Column mainAxisSize="min" crossAxisAlignment="center">
                <strong class="stat-num">{{ profile.following }}</strong>
                <span class="stat-label">Siguiendo</span>
              </Column>
            </Row>
          </Row>

          <Column mainAxisSize="min" :gap="4">
            <strong class="name">{{ profile.name }}</strong>
            <span class="handle">@{{ profile.username }}</span>
            <p class="bio">{{ profile.bio }}</p>
          </Column>
        </Column>
      </Container>

      <Column mainAxisSize="min" :gap="8">
        <span class="section-title">Publicaciones</span>

        <Row :wrap="true" :gap="8">
          <Container
            v-for="post in posts"
            :key="post.id"
            width="calc((100% - 16px) / 3)"
            :borderRadius="8"
            borderColor="#334155"
            :borderWidth="1"
            style="aspect-ratio: 1 / 1; cursor: pointer"
            @click="emit('select-post', post)"
          >
            <img :src="post.imageUrl" :alt="post.caption" class="grid-image" />
          </Container>
        </Row>
      </Column>
    </Column>
  </Container>
</template>

<style scoped>
.profile-avatar {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #38bdf8;
  flex-shrink: 0;
}

.stat-num {
  font-size: 1rem;
  color: #f8fafc;
}

.stat-label {
  font-size: 0.74rem;
  color: #94a3b8;
}

.name {
  font-size: 0.96rem;
  color: #f8fafc;
}

.handle {
  font-size: 0.8rem;
  color: #38bdf8;
}

.bio {
  font-size: 0.84rem;
  color: #cbd5e1;
  margin-top: 2px;
}

.section-title {
  font-size: 0.78rem;
  color: #94a3b8;
  font-weight: 600;
}

.grid-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.2s ease;
}

.grid-image:hover {
  transform: scale(1.04);
}
</style>
