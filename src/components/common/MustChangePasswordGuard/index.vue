<script setup lang="ts">
import { computed, ref } from 'vue'
import { NButton, NForm, NFormItem, NInput, NModal, useMessage } from 'naive-ui'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/store'
import { updatePassword } from '@/api/system/user'
import { isApiErrorNotified } from '@/utils/request/apiMessage'

// 初始默认账号首登强制改密：后端以 mustChangePassword 标记拦截其余接口，
// 前端在此弹出不可关闭的改密框，改密成功后会话已被后端作废，跳回登录页。
const { t } = useI18n()
const ms = useMessage()
const router = useRouter()
const authStore = useAuthStore()

const show = computed(() => Boolean(authStore.userInfo?.mustChangePassword))
const submitting = ref(false)
const form = ref({ oldPassword: '', newPassword: '', confirmPassword: '' })

async function handleSubmit() {
  if (submitting.value)
    return
  const { oldPassword, newPassword, confirmPassword } = form.value
  if (!oldPassword) {
    ms.warning(t('settingUserInfo.oldPasswordRequired'))
    return
  }
  if (!newPassword) {
    ms.warning(t('settingUserInfo.newPasswordRequired'))
    return
  }
  if (newPassword === oldPassword) {
    ms.warning(t('common.mustChangePasswordSameAsOld'))
    return
  }
  if (newPassword !== confirmPassword) {
    ms.warning(t('settingUserInfo.confirmPasswordInconsistentMsg'))
    return
  }
  submitting.value = true
  try {
    const res = await updatePassword(oldPassword, newPassword)
    if (res.code === 0) {
      ms.success(t('common.mustChangePasswordDone'))
      authStore.removeToken()
      form.value = { oldPassword: '', newPassword: '', confirmPassword: '' }
      router.push({ path: '/login' })
    }
    else if (!isApiErrorNotified(res)) {
      ms.error(res.msg || t('common.failed'))
    }
  }
  catch {
    ms.error(t('common.serverError'))
  }
  finally {
    submitting.value = false
  }
}
</script>

<template>
  <NModal
    :show="show"
    preset="card"
    :title="t('common.mustChangePasswordTitle')"
    :mask-closable="false"
    :close-on-esc="false"
    :closable="false"
    style="width: 420px; max-width: calc(100vw - 32px);"
  >
    <p class="must-change-hint">
      {{ t('common.mustChangePasswordHint') }}
    </p>
    <NForm :model="form" label-placement="top" @submit.prevent="handleSubmit">
      <NFormItem :label="t('settingUserInfo.oldPassword')">
        <NInput
          v-model:value="form.oldPassword"
          type="password"
          show-password-on="click"
          :placeholder="t('settingUserInfo.oldPasswordRequired')"
          autocomplete="current-password"
        />
      </NFormItem>
      <NFormItem :label="t('settingUserInfo.newPassword')">
        <NInput
          v-model:value="form.newPassword"
          type="password"
          show-password-on="click"
          :placeholder="t('settingUserInfo.newPasswordRequired')"
          autocomplete="new-password"
        />
      </NFormItem>
      <NFormItem :label="t('settingUserInfo.confirmPassword')">
        <NInput
          v-model:value="form.confirmPassword"
          type="password"
          show-password-on="click"
          :placeholder="t('settingUserInfo.confirmPasswordRequired')"
          autocomplete="new-password"
          @keyup.enter="handleSubmit"
        />
      </NFormItem>
      <NButton type="primary" block :loading="submitting" @click="handleSubmit">
        {{ t('common.confirm') }}
      </NButton>
    </NForm>
  </NModal>
</template>

<style scoped>
.must-change-hint {
  margin: 0 0 14px;
  font-size: 13px;
  line-height: 1.55;
  color: var(--sp-ink-secondary, inherit);
}
</style>
