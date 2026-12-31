<script setup lang="ts">
import HeaderBar from './layout-view/HeaderBar.vue'
</script>

<template lang="pug">
div(class='flex min-h-screen flex-col')
  HeaderBar

  main(class='mx-auto w-full max-w-7xl flex-1 px-2.5 py-6')
    router-view

  footer(
    class='border-t border-yolk-200 bg-yolk-100 py-6 text-center text-sm text-yolk-700'
  ) © Store
</template>
