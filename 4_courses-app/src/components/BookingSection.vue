<template>
  <div v-if="loading" class="animate-pulse p-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
    <SkeletonBookingItem v-for="i in 3" :key="i" />
  </div>

  <div v-else class="p-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
    <BookingItem
     v-for="booking in bookings"
     :key="booking.id"
     :title="booking.title"
     :status="booking.status"
     @at-bt-click="reportCourse(booking.id)"/>
  </div>
</template>


<script setup>
  import { onMounted} from 'vue';

  import BookingItem from '@/components/BookingItem.vue';
  import SkeletonBookingItem from '@/components/SkeletonBookingItem.vue';
  import useBookings from '@/composables/useBookings';

  const {loading, bookings, fetchBookings, reportCourse} = useBookings()

  onMounted(() => {
    fetchBookings()
  })
</script>
