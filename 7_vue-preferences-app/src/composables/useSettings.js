import { ref, watch } from "vue";


const savedData = function (key, defaults) {

  const stored = localStorage.getItem(key)

  return stored != null ? JSON.parse(stored) : defaults
}



const general = ref( savedData('general', {
    about: "",
    country: "USA",
    gender: "male",
    email: "",
    username: "",
  }))




const notifications = ref( savedData('notifications', {
  email: true,
  sms: false,
}))

const privacy = ref(savedData('privacy',{
  searchIndexing: false,
  visibility: 'public',
}))


watch(general, (value) => localStorage.setItem('general' ,JSON.stringify(value)), {deep: true})
watch(notifications, (value) => localStorage.setItem('notifications', JSON.stringify(value)), {deep:true})
watch(privacy, (value) => localStorage.setItem('privacy', JSON.stringify(value)), {deep:true})

export function useSettings() {
  return { general, notifications, privacy };
}

