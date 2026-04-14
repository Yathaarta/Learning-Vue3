<template>

  <h1 class="text-4xl font-medium text-center p-3">Courses Hub</h1>
  <h1 class="text-2xl font-medium mx-5">All Courses</h1>

  <CourseSection />

  <h1 class="text-2xl font-medium mx-5">Your Courses</h1>

  <BookingSection />

</template>



<script setup>
  import CourseSection from '@/components/CourseSection.vue';
  import BookingSection from '@/components/BookingSection.vue';
</script>


<!-- dont need style as we using tailwind -->