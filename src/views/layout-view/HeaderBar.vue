<script setup lang="ts">
import { ElButton } from 'element-plus'
</script>

<template lang="pug">
header(class='sticky top-0 z-10 border-b border-gray-200 bg-white')
  div(class='mx-auto flex max-w-6xl items-center justify-between px-4 py-3')
    router-link(:to='{ name: "home" }', class='text-xl font-bold text-blue-950') Store
    div(class='flex')
      el-button 登入
      el-button(type='primary') 註冊
</template>
