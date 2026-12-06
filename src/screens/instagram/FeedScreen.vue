<script setup>
defineProps({
  posts: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['select-post', 'open-profile'])
</script>

<template>
  <Container :flex="1" alignment="topCenter" :padding="12" style="overflow-y: auto">
    <Column mainAxisSize="min" :gap="16" style="width: 100%; max-width: 520px; flex-shrink: 0">
      <Container
        v-for="post in posts"
        :key="post.id"
        color="#1e293b"
        borderColor="#334155"
        :borderWidth="1"
        :borderRadius="12"
        :elevation="2"
      >
        <Column mainAxisSize="min">
          <Container :padding="10">
            <Row
              mainAxisAlignment="spaceBetween"
              crossAxisAlignment="center"
              style="cursor: pointer"
              @click="emit('open-profile')"
            >
              <Row mainAxisSize="min" crossAxisAlignment="center" :gap="10">
                <img :src="post.avatar" :alt="post.author" class="avatar" />
                <Column mainAxisSize="min">
                  <strong class="username">@{{ post.author }}</strong>
                  <span class="location">{{ post.location }}</span>
                </Column>
              </Row>
              <span class="date">{{ post.date }}</span>
            </Row>
          </Container>

          <div class="image-wrapper" @click="emit('select-post', post)">
            <img :src="post.imageUrl" :alt="post.caption" class="post-image" />
          </div>

          <Container :padding="12">
            <Column mainAxisSize="min" :gap="6">
              <Row mainAxisAlignment="spaceBetween" crossAxisAlignment="center">
                <span class="likes">♥ {{ post.likes }} Me gusta</span>
                <button class="detail-link" @click="emit('select-post', post)">
                  Ver detalle →
                </button>
              </Row>
              <p class="caption">
                <strong class="username-inline" @click="emit('open-profile')">
                  @{{ post.author }}
                </strong>
                {{ post.caption }}
              </p>
            </Column>
          </Container>
        </Column>
      </Container>
    </Column>
  </Container>
</template>

<style scoped>
.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #38bdf8;
}

.username {
  font-size: 0.88rem;
  color: #f8fafc;
}

.location,
.date {
  font-size: 0.75rem;
  color: #94a3b8;
}

.image-wrapper {
  width: 100%;
  aspect-ratio: 4 / 3;
  cursor: pointer;
  overflow: hidden;
  background-color: #0f172a;
}

.post-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.2s ease;
}

.image-wrapper:hover .post-image {
  transform: scale(1.02);
}

.likes {
  font-size: 0.84rem;
  font-weight: 600;
  color: #f472b6;
}

.detail-link {
  background: none;
  border: none;
  color: #38bdf8;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}

.caption {
  font-size: 0.86rem;
  color: #e2e8f0;
  line-height: 1.4;
}

.username-inline {
  color: #f8fafc;
  cursor: pointer;
  margin-right: 4px;
}
</style>
