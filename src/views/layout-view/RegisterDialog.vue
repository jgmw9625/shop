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
import { credentialService } from '@/services'
import type { RegisterParams } from '@/services/credential'
import { HttpError } from '@/services/utils/http-error'
import { useUserStore } from '@/stores/user'

const emit = defineEmits<{
  // 改開登入彈窗
  login: []
}>()

const visible = defineModel<boolean>({ required: true })

const user = useUserStore()

const formRef = ref<FormInstance>()
const form = reactive<RegisterParams>({
  email: '',
  password: '',
  name: '',
  phone: '',
})

// 欄位限制與後端一致
const rules: FormRules<RegisterParams> = {
  email: [
    { required: true, whitespace: true, message: '請輸入 Email' },
    { type: 'email', message: 'Email 格式錯誤', transform: (v) => v.trim() },
    { max: 100, message: '最多 100 字' },
  ],
  password: [
    { required: true, message: '請輸入密碼' },
    { min: 8, message: '至少 8 個字元' },
    {
      // 後端限制 72 位元組（中文一個字 3 位元組）
      validator: (_rule, value: string, callback) => {
        const tooLong = new TextEncoder().encode(value).length > 72
        callback(tooLong ? new Error('密碼過長') : undefined)
      },
    },
  ],
  name: [
    { required: true, whitespace: true, message: '請輸入姓名' },
    { max: 50, message: '最多 50 字' },
  ],
  phone: [
    { required: true, message: '請輸入手機號碼' },
    { pattern: /^\s*09\d{8}\s*$/, message: '需為 09 開頭的 10 碼手機號碼' },
  ],
}

const isLoading = ref(false)

const register = async () => {
  if (isLoading.value) return
  isLoading.value = true
  try {
    const isValid = await formRef.value?.validate().catch(() => false)
    if (!isValid) return
    await credentialService.register({ ...form })
    await loginAfterRegister()
  } catch (error) {
    ElMessage.error(
      error instanceof HttpError && error.status < 500
        ? error.message
        : '註冊失敗，請稍後再試'
    )
  } finally {
    isLoading.value = false
  }
}

// 註冊成功後直接登入；這步失敗時帳號已建立，改請使用者自行登入
const loginAfterRegister = async () => {
  try {
    await user.login({ email: form.email, password: form.password })
    ElMessage.success('註冊成功')
    visible.value = false
  } catch {
    ElMessage.warning('註冊成功，請重新登入')
    emit('login')
  }
}
</script>

<template lang="pug">
el-dialog(
  v-model='visible',
  title='會員註冊',
  width='min(400px, 92vw)',
  @closed='formRef?.resetFields()'
)
  el-form(
    ref='formRef',
    :model='form',
    :rules='rules',
    label-position='top',
    @submit.prevent='register'
  )
    el-form-item(label='Email', prop='email')
      el-input(
        v-model='form.email',
        autocomplete='email',
        placeholder='請輸入 Email'
      )
    el-form-item(label='密碼', prop='password')
      el-input(
        v-model='form.password',
        type='password',
        autocomplete='new-password',
        placeholder='至少 8 個字元',
        show-password
      )
    el-form-item(label='姓名', prop='name')
      el-input(v-model='form.name', autocomplete='name', placeholder='請輸入姓名')
    el-form-item(label='手機', prop='phone')
      el-input(
        v-model='form.phone',
        autocomplete='tel',
        placeholder='09xxxxxxxx'
      )
    el-button(
      type='primary',
      native-type='submit',
      class='w-full',
      :loading='isLoading'
    ) 註冊
  p(class='mt-4 text-center text-sm')
    | 已經有帳號？
    el-button(link, type='primary', @click='emit("login")') 登入
</template>
