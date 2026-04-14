<template>
  <h1>Counter is: {{ counter }}</h1>

  <button @click="Decrement">Decrement -1</button>
  <button @click="counter++">Incement +1</button>
</template>

<script setup>
  import {ref} from 'vue';

  const counter = ref(0);

  const Decrement = () => {
    counter.value--;
  }


</script>