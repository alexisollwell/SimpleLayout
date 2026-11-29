<script>
import { ref } from 'vue'

const nivel = ref(40)
const segundos = ref(0)
const corriendo = ref(false)
const modoIndex = ref(0)
let timerId = null

const MODOS = [
  { nombre: 'Esmeralda', fondo: '#064e3b', acento: '#34d399', barra: '#10b981' },
  { nombre: 'Cian', fondo: '#083344', acento: '#22d3ee', barra: '#06b6d4' },
  { nombre: 'Violeta', fondo: '#3b0764', acento: '#c084fc', barra: '#a855f7' },
]

function toggleTimer() {
  corriendo.value = !corriendo.value
  if (corriendo.value && !timerId) {
    timerId = setInterval(() => {
      segundos.value++
    }, 1000)
  } else if (!corriendo.value && timerId) {
    clearInterval(timerId)
    timerId = null
  }
}

function resetTimer() {
  corriendo.value = false
  if (timerId) {
    clearInterval(timerId)
    timerId = null
  }
  segundos.value = 0
}
</script>

<script setup>
import { computed } from 'vue'

const modoActual = computed(() => MODOS[modoIndex.value])

function cambiarNivel(delta) {
  nivel.value = Math.min(100, Math.max(0, nivel.value + delta))
}

function cambiarModo(index) {
  modoIndex.value = index
}

const tiempoFormateado = computed(() => {
  const mins = String(Math.floor(segundos.value / 60)).padStart(2, '0')
  const secs = String(segundos.value % 60).padStart(2, '0')
  return `${mins}:${secs}`
})
</script>

<template>
  <Container
    :flex="1"
    :color="modoActual.fondo"
    :borderColor="modoActual.acento"
    :borderWidth="2"
    :borderRadius="10"
    :padding="12"
  >
    <Column mainAxisAlignment="spaceBetween" :gap="10">
      <Row mainAxisAlignment="spaceBetween" crossAxisAlignment="center" mainAxisSize="max" :gap="8">
        <div class="widget-header">
          <span class="dot" :style="{ backgroundColor: corriendo ? '#4ade80' : '#f87171' }" />
          <strong class="widget-title">Componente Independiente</strong>
        </div>

        <Row mainAxisSize="min" :gap="6">
          <button
            v-for="(modo, idx) in MODOS"
            :key="modo.nombre"
            class="chip-btn"
            :class="{ active: idx === modoIndex }"
            :style="{ borderColor: modo.acento }"
            @click="cambiarModo(idx)"
          >
            {{ modo.nombre }}
          </button>
        </Row>
      </Row>

      <Column :gap="6" mainAxisSize="min">
        <Row mainAxisAlignment="spaceBetween" crossAxisAlignment="center" mainAxisSize="max">
          <span class="label">Carga del contenedor (flex dinámico)</span>
          <strong class="value" :style="{ color: modoActual.acento }">{{ nivel }}%</strong>
        </Row>

        <Container
          :height="18"
          color="rgba(15, 23, 42, 0.65)"
          :borderColor="modoActual.acento"
          :borderWidth="1"
          :borderRadius="999"
          :padding="2"
        >
          <Row :gap="0">
            <Container
              v-if="nivel > 0"
              :flex="nivel"
              :color="modoActual.barra"
              :borderRadius="999"
            />
            <Container v-if="nivel < 100" :flex="100 - nivel" color="transparent" />
          </Row>
        </Container>
      </Column>

      <Row mainAxisAlignment="spaceBetween" crossAxisAlignment="center" :gap="8" wrap>
        <Row mainAxisSize="min" :gap="6">
          <button class="action-btn" @click="cambiarNivel(-10)">-10%</button>
          <button class="action-btn" @click="cambiarNivel(10)">+10%</button>
          <button class="action-btn secondary" @click="nivel = 50">50%</button>
        </Row>

        <Row mainAxisSize="min" crossAxisAlignment="center" :gap="6">
          <span class="timer-display">{{ tiempoFormateado }}</span>
          <button
            class="action-btn"
            :style="{ backgroundColor: corriendo ? '#ef4444' : modoActual.barra }"
            @click="toggleTimer"
          >
            {{ corriendo ? 'Pausar' : 'Iniciar' }}
          </button>
          <button class="action-btn secondary" @click="resetTimer">00:00</button>
        </Row>
      </Row>
    </Column>
  </Container>
</template>

<style scoped>
.widget-header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  box-shadow: 0 0 8px currentColor;
}

.widget-title {
  font-size: 0.9rem;
  color: #f8fafc;
}

.label {
  font-size: 0.78rem;
  color: #cbd5e1;
}

.value {
  font-size: 0.9rem;
  font-family: monospace;
}

.chip-btn {
  background: rgba(15, 23, 42, 0.55);
  color: #e2e8f0;
  border: 1px solid transparent;
  border-radius: 999px;
  padding: 3px 9px;
  font-size: 0.72rem;
  cursor: pointer;
  transition: all 0.15s ease;
}

.chip-btn.active {
  background: rgba(255, 255, 255, 0.18);
  font-weight: 700;
}

.action-btn {
  background: rgba(255, 255, 255, 0.16);
  color: #f8fafc;
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 6px;
  padding: 5px 10px;
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.1s ease, background 0.15s ease;
}

.action-btn:hover {
  background: rgba(255, 255, 255, 0.26);
}

.action-btn:active {
  transform: scale(0.96);
}

.action-btn.secondary {
  background: rgba(15, 23, 42, 0.5);
}

.timer-display {
  font-family: monospace;
  font-size: 0.85rem;
  font-weight: 700;
  background: rgba(15, 23, 42, 0.6);
  padding: 4px 8px;
  border-radius: 6px;
  color: #f8fafc;
}
</style>
