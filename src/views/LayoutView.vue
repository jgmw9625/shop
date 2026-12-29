<script setup lang="ts">
import HeaderBar from './layout-view/HeaderBar.vue'
</script>

<template lang="pug">
div(class='flex min-h-screen flex-col')
  HeaderBar

  main(class='mx-auto w-full max-w-6xl flex-1 px-4 py-6')
    router-view

  footer(class='border-t border-gray-200 py-6 text-center text-sm text-gray-500') © Store
</template>
