<template>

  <div v-if="loading" class="animate-pulse p-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"> <SkeletonCourseItem v-for="i in 6" :key="i" /> </div>

  <div v-else class="p-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
    <CourseItem
      v-for="course in courses"
      :key="course.id"
      :title="course.title"
      :price="course.price"
      :description="course.description"
      @at-bt-click="registerCourse(course)"/>
  </div>
</template>

<script setup>

import { ref, onMounted} from 'vue';
import CourseItem from './CourseItem.vue';
import SkeletonCourseItem from './SkeletonCourseItem.vue';
import useBookings from '@/composables/useBookings';

const {loading, registerCourse} = useBookings()
const courses = ref([]);

const fetchCourses = async () => {
    loading.value = true
    try {
        const response = await fetch('https://69dfe2fe29c070e6597afb64.mockapi.io/courses')
        courses.value = await response.json()
    } catch (error) {
        console.error("Failed to fetch courses:", error)
    } finally {
        loading.value = false
    }
}

onMounted(() => {
    fetchCourses()
})

</script>
