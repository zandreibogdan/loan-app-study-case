<script setup lang="ts">
/**
 * Root component. Provides the shared layout and a router-view with a small
 * fade transition. Lazy-loaded routes resolve inside <RouterView>.
 */
import { RouterView } from 'vue-router';
import DefaultLayout from '@/shared/layouts/DefaultLayout.vue';
</script>

<template>
  <DefaultLayout>
    <RouterView v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </RouterView>
  </DefaultLayout>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 150ms ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
