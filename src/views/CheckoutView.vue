<script setup lang="ts">
import { reactive, ref, watch } from 'vue'
import {
  ElAlert,
  ElButton,
  ElEmpty,
  ElForm,
  ElFormItem,
  ElInput,
  ElResult,
  ElSkeleton,
  type FormInstance,
  type FormRules,
} from 'element-plus'
import { orderService } from '@/services'
import { HttpError } from '@/services/utils/http-error'
import { useAuthDialogStore } from '@/stores/auth-dialog'
import { useCartStore } from '@/stores/cart'
import { useUserStore } from '@/stores/user'
import { formatPrice } from '@/use-cases/format-price'

const user = useUserStore()
const cart = useCartStore()
const authDialog = useAuthDialogStore()

type PickupForm = { pickupName: string; pickupPhone: string; note: string }

const formRef = ref<FormInstance>()
const form = reactive<PickupForm>({
  pickupName: '',
  pickupPhone: '',
  note: '',
})

// 欄位限制與後端一致
const rules: FormRules<PickupForm> = {
  pickupName: [
    { required: true, whitespace: true, message: '請輸入取貨人' },
    { max: 50, message: '最多 50 字' },
  ],
  pickupPhone: [
    { required: true, message: '請輸入手機號碼' },
    { pattern: /^\s*09\d{8}\s*$/, message: '需為 09 開頭的 10 碼手機號碼' },
  ],
  note: [{ max: 200, message: '最多 200 字' }],
}

const orderNo = ref<string | null>(null)
const errorMessage = ref<string | null>(null)
const isSubmitting = ref(false)

// 取貨資料預設帶入會員資料；換帳號時重新帶入，並清掉上一個人的結果
watch(
  () => user.member?.uuid,
  () => {
    form.pickupName = user.member?.name ?? ''
    form.pickupPhone = user.member?.phone ?? ''
    form.note = ''
    orderNo.value = null
    errorMessage.value = null
  },
  { immediate: true },
)

const submit = async () => {
  if (isSubmitting.value) return
  isSubmitting.value = true
  errorMessage.value = null
  try {
    const isValid = await formRef.value?.validate().catch(() => false)
    if (!isValid) return

    const items = cart.items.map(({ goodsId, quantity }) => ({
      goodsId,
      quantity,
    }))
    const result = await orderService.createOrder({ ...form, items })
    // 只移除這次送出的商品，送出期間在其他分頁加的保留
    items.forEach(({ goodsId }) => cart.remove(goodsId))
    orderNo.value = result.orderNo
  } catch (error) {
    // 4xx 是後端明確拒絕；其他情況（斷線、5xx）無法確定訂單有沒有成立，避免使用者直接重送
    errorMessage.value =
      error instanceof HttpError && error.status < 500
        ? error.message
        : '無法確認訂單是否成立，請先向店家確認，避免重複下單'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template lang="pug">
div(class='mx-auto flex w-full max-w-xl flex-col gap-4')
  h1(class='text-2xl font-bold') 結帳

  el-skeleton(v-if='user.member === undefined', :rows='6', animated)

  el-empty(v-else-if='user.member === null', description='請先登入才能結帳')
    el-button(type='primary', @click='authDialog.current = "login"') 登入

  el-result(
    v-else-if='orderNo',
    icon='success',
    title='訂單已成立',
    :sub-title='`訂單編號 ${orderNo}，到店取貨時付款`'
  )
    template(#extra)
      router-link(:to='{ name: "home" }')
        el-button(type='primary') 繼續購物

  el-empty(v-else-if='cart.items.length === 0', description='購物車是空的')
    router-link(:to='{ name: "home" }')
      el-button(type='primary') 去逛逛

  template(v-else)
    section(class='rounded-lg bg-white p-4', aria-label='訂單內容')
      ul(class='flex flex-col gap-2')
        li(v-for='item in cart.items', :key='item.goodsId', class='flex justify-between gap-3')
          span(class='min-w-0 truncate') {{ item.name }} × {{ item.quantity }}
          span(class='shrink-0') {{ formatPrice(item.price * item.quantity) }}
      p(class='mt-3 flex justify-between border-t border-yolk-200 pt-3 text-lg font-bold')
        span 預估金額
        span(class='text-yolk-700') {{ formatPrice(cart.totalAmount) }}
      p(class='mt-1 text-sm') 到店取貨付款，實際金額以訂單成立當下為準

    el-alert(
      v-if='errorMessage',
      :title='errorMessage',
      type='error',
      show-icon,
      :closable='false'
    )

    el-form(
      ref='formRef',
      :model='form',
      :rules='rules',
      :disabled='isSubmitting',
      label-position='top',
      @submit.prevent='submit'
    )
      el-form-item(label='取貨人', prop='pickupName')
        el-input(v-model='form.pickupName', autocomplete='name')
      el-form-item(label='手機', prop='pickupPhone')
        el-input(v-model='form.pickupPhone', autocomplete='tel', placeholder='09xxxxxxxx')
      el-form-item(label='備註（選填）', prop='note')
        el-input(v-model='form.note', type='textarea', :rows='3', maxlength='200', show-word-limit)
      el-button(
        type='primary',
        native-type='submit',
        size='large',
        class='w-full',
        :loading='isSubmitting'
      ) 送出訂單
</template>
