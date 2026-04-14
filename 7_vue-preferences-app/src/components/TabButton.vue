<template>
    <button :class="{
        'p-4 border-b-2': true, 
        'border-transparent': !isActive, 
        'border-b-blue-500 text-blue-500':isActive
        }" @click="$emit('tabSelected')">
        {{ tab }}
    </button>
</template>



<script setup>
import { computed } from 'vue';

const isActive = computed(() => prop.currentTab === prop.tab )

const prop = defineProps({
    currentTab: String,
    tab: String,
})


defineEmits(['tabSelected'])
</script>