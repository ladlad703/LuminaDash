<script setup lang="ts">
defineProps<{
  title: string;
  subtitle: string;
  compact?: boolean;
}>();
</script>

<template>
  <header class="panel-header" :class="{ compact }">
    <div>
      <h2>{{ title }}</h2>
      <p>{{ subtitle }}</p>
    </div>
    <span class="header-line" />
  </header>
</template>

<style scoped>
.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 14px;
}

.panel-header.compact {
  margin-bottom: 4px;
}

h2 {
  margin: 0;
  color: var(--color-text);
  font-size: 22px;
  letter-spacing: 2px;
}

p {
  margin: 6px 0 0;
  color: var(--color-text-muted);
  font-size: 13px;
}

.header-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, rgb(0 229 255 / 55%), transparent);
}
</style>
