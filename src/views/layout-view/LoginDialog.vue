<script setup lang="ts">
import { reactive, ref } from 'vue'
import {
  ElButton,
  ElDialog,
  ElForm,
  ElFormItem,
  ElInput,
  ElMessage,
  type FormInstance,
  type FormRules,
} from 'element-plus'
import type { LoginParams } from '@/services/credential'
import { HttpError } from '@/services/utils/http-error'
import { useUserStore } from '@/stores/user'

const emit = defineEmits<{
  // 改開註冊彈窗
  register: []
}>()

const visible = defineModel<boolean>({ required: true })

const user = useUserStore()

const formRef = ref<FormInstance>()
const form = reactive<LoginParams>({ email: '', password: '' })

const rules: FormRules<LoginParams> = {
  email: [{ required: true, whitespace: true, message: '請輸入 Email' }],
  password: [{ required: true, message: '請輸入密碼' }],
}

const isLoading = ref(false)

const login = async () => {
  if (isLoading.value) return
  isLoading.value = true
  try {
    const isValid = await formRef.value?.validate().catch(() => false)
    if (!isValid) return
    await user.login({ ...form })
    ElMessage.success('登入成功')
    visible.value = false
  } catch (error) {
    ElMessage.error(
      error instanceof HttpError && error.status < 500
        ? error.message
        : '登入失敗，請稍後再試'
    )
  } finally {
    isLoading.value = false
  }
}
</script>

<template lang="pug">
el-dialog(
  v-model='visible',
  title='會員登入',
  width='min(400px, 92vw)',
  @closed='formRef?.resetFields()'
)
  el-form(
    ref='formRef',
    :model='form',
    :rules='rules',
    label-position='top',
    @submit.prevent='login'
  )
    el-form-item(label='Email', prop='email')
      el-input(
        v-model='form.email',
        autocomplete='username',
        placeholder='請輸入 Email'
      )
    el-form-item(label='密碼', prop='password')
      el-input(
        v-model='form.password',
        type='password',
        autocomplete='current-password',
        placeholder='請輸入密碼',
        show-password
      )
    el-button(
      type='primary',
      native-type='submit',
      class='w-full',
      :loading='isLoading'
    ) 登入
  p(class='mt-4 text-center text-sm')
    | 還沒有帳號？
    el-button(link, type='primary', @click='emit("register")') 註冊
</template>
