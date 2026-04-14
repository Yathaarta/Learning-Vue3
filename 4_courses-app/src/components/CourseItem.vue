<template>
    <CardSection>
        <template #header>{{ title }}</template>
        <template #default> {{ price }} </template>  <!--un-named template should bear name default to go into unnamed slot-->
        <!--  {{ price }}                                or just write content within deftault template without template-->
        <template #footer>
            {{ description }}
            <div class="flex justify-end p-4 -m-4 mt-4 bg-green-100 "> 
                <RoundedButton @bt-click="$emit('at-bt-click'); console.log('Purchase-btn-clicked');" variant="success">Purchase</RoundedButton>
            </div>
        </template>
        
    </CardSection>
</template>

<script setup>

import CardSection from './CardSection.vue';
import RoundedButton from './RoundedButton.vue';

    defineProps({
        title: String,
        price: Number,
        description: String
    })

    defineEmits(['at-bt-click'])

</script>