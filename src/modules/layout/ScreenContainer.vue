<script setup lang="ts">
import autofit from 'autofit.js';
import { onBeforeUnmount, onMounted } from 'vue';

import { createLogger } from '@/core/logger';

const logger = createLogger('screen-container');

onMounted(() => {
  autofit.init({
    dw: 1920,
    dh: 1080,
    el: '#screen-root',
    resize: true
  });
  logger.debug('Autofit initialized');
});

onBeforeUnmount(() => {
  autofit.off();
});
</script>

<template>
  <div id="screen-root" class="screen-root">
    <div class="star-field" />
    <slot />
  </div>
</template>

<style scoped>
.screen-root {
  position: relative;
  width: 1920px;
  height: 1080px;
  padding: 30px;
  overflow: hidden;
  background:
    radial-gradient(circle at 18% 22%, rgb(0 229 255 / 18%), transparent 28%),
    radial-gradient(circle at 80% 16%, rgb(132 92 255 / 22%), transparent 28%),
    linear-gradient(145deg, #07111f 0%, #0a1630 48%, #040812 100%);
}

.star-field {
  position: absolute;
  inset: 0;
  background-image:
    radial-gradient(circle, rgb(255 255 255 / 38%) 1px, transparent 1px),
    radial-gradient(circle, rgb(0 229 255 / 32%) 1px, transparent 1px);
  background-position: 0 0, 18px 24px;
  background-size: 54px 54px, 72px 72px;
  opacity: 0.28;
  animation: drift 28s linear infinite;
  pointer-events: none;
}

:deep(> *) {
  position: relative;
  z-index: 1;
}
</style>
