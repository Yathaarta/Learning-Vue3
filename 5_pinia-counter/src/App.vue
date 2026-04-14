<!-- cannot use composables as each place where they are imported, a local copy of the data is made so the same data is not being shared or updated by different components therefore we have to use state management library pinia.  -->

<template>

<countA></countA>  
<hr>
<countB></countB>

</template>


<script setup>
import countA from '@/components/countA.vue';
import countB from '@/components/countB.vue';



</script>

