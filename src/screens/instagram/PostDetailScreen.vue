<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  post: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['open-profile', 'back'])

const liked = ref(false)

watch(
  () => props.post?.id,
  () => {
    liked.value = false
  }
)
</script>

<template>
  <Container :flex="1" alignment="topCenter" :padding="12" style="overflow-y: auto">
    <Column
      v-if="post"
      mainAxisSize="min"
      :gap="14"
      style="width: 100%; max-width: 560px; flex-shrink: 0"
    >
      <Container
        color="#1e293b"
        borderColor="#334155"
        :borderWidth="1"
        :borderRadius="12"
        :elevation="2"
      >
        <Column mainAxisSize="min">
          <Container :padding="12">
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
                  <span class="meta">{{ post.location }} · {{ post.date }}</span>
                </Column>
              </Row>
              <span class="profile-hint">Perfil</span>
            </Row>
          </Container>

          <img :src="post.imageUrl" :alt="post.caption" class="detail-image" />

          <Container :padding="14">
            <Column mainAxisSize="min" :gap="10">
              <Row mainAxisAlignment="spaceBetween" crossAxisAlignment="center">
                <span class="meta">Post #{{ post.id }}</span>
              </Row>

              <p class="caption">{{ post.caption }}</p>

              <!-- Comentarios -->
              <Container
                color="#0f172a"
                borderColor="#334155"
                :borderWidth="1"
                :borderRadius="8"
                :padding="10"
              >
                <Column mainAxisSize="min" :gap="8">
                  <span class="comments-title">Comentarios ({{ post.comments.length }})</span>
                  <div v-for="(c, index) in post.comments" :key="index" class="comment">
                    <strong>@{{ c.user }}</strong> {{ c.text }}
                  </div>
                </Column>
              </Container>
            </Column>
          </Container>
        </Column>
      </Container>
    </Column>

    <Container
      v-else
      color="#1e293b"
      borderColor="#334155"
      :borderWidth="1"
      :borderRadius="12"
      :padding="20"
      alignment="center"
    >
      <Column mainAxisSize="min" crossAxisAlignment="center" :gap="10">
        <p class="caption">No se encontró la publicación.</p>
        <button class="like-btn" @click="emit('back')">Volver al Feed</button>
      </Column>
    </Container>
  </Container>
</template>

<style scoped>
.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #38bdf8;
}

.username {
  font-size: 0.92rem;
  color: #f8fafc;
}

.meta {
  font-size: 0.76rem;
  color: #94a3b8;
}

.profile-hint {
  font-size: 0.78rem;
  color: #38bdf8;
  font-weight: 600;
}

.detail-image {
  width: 100%;
  max-height: 380px;
  object-fit: cover;
  display: block;
}

.like-btn {
  background: #334155;
  color: #f8fafc;
  border: 1px solid #475569;
  border-radius: 8px;
  padding: 6px 12px;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
}

.like-btn.active {
  background: #be185d;
  border-color: #f472b6;
}

.caption {
  font-size: 0.9rem;
  color: #e2e8f0;
  line-height: 1.5;
}

.comments-title {
  font-size: 0.76rem;
  font-weight: 700;
  color: #94a3b8;
  text-transform: uppercase;
}

.comment {
  font-size: 0.84rem;
  color: #cbd5e1;
}
</style>
