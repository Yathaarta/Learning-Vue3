<template>
  <div class="max-w-2xl mx-auto px-4">
    <nav class="font-medium text-center text-gray-500 border-b border-gray-300 mb-4 ">
      <ul class="flex flex-wrap">
        <li v-for="tab in tabs" :key="tab.key">
          <TabButton :tab="tab.label" :current-tab="currentTab" @tab-selected="currentTab = tab.label"></TabButton>
        </li>
      </ul>
    </nav>
    <FadeTransition>
      <KeepAlive>
        <component :is="currentActiveComp"></component>
      </KeepAlive>
    </FadeTransition>

    <ToastNotifications></ToastNotifications>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import TabButton from '@/components/TabButton.vue';
import GeneralSettings from '@/components/GeneralSettings.vue';
import NotificationsSetting from '@/components/NotificationsSetting.vue';
import PrivacySettings from '@/components/PrivacySettings.vue';
import FadeTransition from '@/components/FadeTransition.vue';
import ToastNotifications from '@/components/ToastNotifications.vue';

const tabs = ref(
  [{
    key:1,
    label:'General',
    component: GeneralSettings
  },
  {
    key:2,
    label: 'Notification',
    component: NotificationsSetting
  },
  {
    key:3,
    label:'Privacy',
    component: PrivacySettings
  }])

const currentTab = ref('General')

const currentActiveComp = computed(() => tabs.value.find((tab) => tab.label === currentTab.value).component)
</script>



