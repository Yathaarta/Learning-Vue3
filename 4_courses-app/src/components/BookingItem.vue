<template>
    <CardSection>
        <div class="flex justify-between items-center ">
            <div>{{ title }}</div>
            <div>
                <component :is="icon" :class="{'animate-spin': pending}"></component>
            </div>
            <RoundedButton @bt-click="$emit('at-bt-click'); console.log('Report-btn-clicked');" variant="danger">Report</RoundedButton>
        </div>
    </CardSection>
</template>

<script setup>
import { computed } from 'vue';

import CardSection from './CardSection.vue';
import RoundedButton from './RoundedButton.vue';
import { LoaderCircle, Check } from 'lucide-vue-next';

const props = defineProps({
    title: String,
    status: String,
})

const pending = computed(() => props.status === 'pending')  
const icon = computed(() => (pending.value ? LoaderCircle : Check))

defineEmits(['at-bt-click'])

</script>