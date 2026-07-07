<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue';

import { formatCompactNumber } from '@/core/utils';

const props = defineProps<{
  label: string;
  value: number;
  unit: string;
  trend: number;
  icon: string;
}>();

const displayValue = ref(props.value);
let frameId = 0;

function animateTo(target: number): void {
  cancelAnimationFrame(frameId);

  const startValue = displayValue.value;
  const startTime = performance.now();
  const duration = 640;

  const tick = (time: number): void => {
    const progress = Math.min((time - startTime) / duration, 1);
    displayValue.value = Math.round(startValue + (target - startValue) * progress);

    if (progress < 1) {
      frameId = requestAnimationFrame(tick);
    }
  };

  frameId = requestAnimationFrame(tick);
}

watch(
  () => props.value,
  (nextValue) => animateTo(nextValue),
  { immediate: true }
);

onBeforeUnmount(() => {
  cancelAnimationFrame(frameId);
});

const formattedValue = computed(() => formatCompactNumber(displayValue.value));
const trendClass = computed(() => (props.trend >= 0 ? 'up' : 'down'));
const trendPrefix = computed(() => (props.trend >= 0 ? '+' : ''));
</script>

<template>
  <article class="kpi-card">
    <div class="icon-wrap">{{ icon }}</div>
    <div class="content">
      <p class="label">{{ label }}</p>
      <div class="value-row">
        <strong>{{ formattedValue }}</strong>
        <span>{{ unit }}</span>
      </div>
      <p class="trend" :class="trendClass">{{ trendPrefix }}{{ trend.toFixed(1) }}%</p>
    </div>
  </article>
</template>

<style scoped>
.kpi-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 20px;
  min-height: 0;
  padding: 26px;
  overflow: hidden;
  border: 1px solid rgb(0 229 255 / 22%);
  border-radius: 26px;
  background: linear-gradient(135deg, rgb(16 31 67 / 92%), rgb(7 15 33 / 88%));
  box-shadow: var(--shadow-panel);
}

.kpi-card::after {
  position: absolute;
  inset: auto -18% -46% 22%;
  height: 110px;
  background: radial-gradient(circle, rgb(0 229 255 / 26%), transparent 68%);
  content: '';
  animation: breathing 3.4s ease-in-out infinite;
}

.icon-wrap {
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  border: 1px solid rgb(0 229 255 / 34%);
  border-radius: 22px;
  color: var(--color-primary);
  font-size: 34px;
  background: rgb(0 229 255 / 8%);
  box-shadow: 0 0 26px rgb(0 229 255 / 18%);
}

.content {
  position: relative;
  z-index: 1;
}

.label {
  margin: 0 0 10px;
  color: var(--color-text-muted);
  font-size: 16px;
}

.value-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

strong {
  color: var(--color-text);
  font-size: 36px;
  line-height: 1;
  text-shadow: 0 0 20px rgb(0 229 255 / 35%);
}

.value-row span {
  color: var(--color-text-muted);
  font-size: 14px;
}

.trend {
  margin: 12px 0 0;
  font-size: 15px;
}

.trend.up {
  color: var(--color-success);
}

.trend.down {
  color: var(--color-danger);
}
</style>
