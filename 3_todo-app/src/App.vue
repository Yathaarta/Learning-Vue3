<template>

<div class="wrapper">
  <h1>Todo App</h1> 
  <div class="input-row">
    <input type="text" placeholder="add task here" v-model="newTask" @keyup.enter="addTask">
    <button @click="addTask">Add</button>
  </div>

  <input type="text" class="search-input" placeholder="search here" v-model="search">
  <div class="filters">
    <button v-for="f in filters" :key="f" @click="activeFilter = f" :class="{active: activeFilter === f}">{{ f }}</button>
  </div>

  <ul class="task-list">
    <li v-for="task in filterTasks" :key="task.id" :class="{ done:task.completed, editing: editingId === task.id }">
      <template v-if="editingId === task.id">
        <input 
        type="text" 
        v-model="editingBuffer" 
        class="edit-input" 
        @keyup.enter="finishEdit(task)"
        @blur="finishEdit(task)"
        @keyup.esc="cancelEdit()"
        :ref="(el) => el && el.focus()" />

      </template>
      <template v-else>
        <button @click="removeTask(task.id)" class="delete">X</button>
        <button class="fav" @click="toggleFav(task)">
          {{ task.favorite ? '★' : '☆'}}
        </button>
        <input type="checkbox" v-model="task.completed">
        <span @dblclick="startEdit(task)">{{ task.text }}</span>
      </template>
    </li>
  </ul>
</div>

</template>




<script setup>

import {ref, computed, watch, onMounted} from 'vue';

const newTask = ref('')
const tasks = ref([])

function addTask() {
  const text = newTask.value.trim()
  if (!text) {
    return
  }

  tasks.value.push({
    id: Date.now(),
    text: text,
    completed: false,
    favorite: false,
  })

  newTask.value = ''
}

const editingId = ref(null)
const editingBuffer = ref('')

function removeTask(id) {
  tasks.value = tasks.value.filter((t) => t.id != id)
}

function startEdit(task) {
  editingId.value = task.id
  editingBuffer.value = task.text
}

function cancelEdit() {
  editingId.value = null
  editingBuffer.value = ''
}

function finishEdit(task) {
  if(editingId.value !== task.id) {
    return
  }

  const trimmed = editingBuffer.value.trim()

  if(!trimmed) {
    removeTask(task.id)
  } else {
    task.text = trimmed
  }

  cancelEdit()
}

function toggleFav(task) {
  task.favorite = !task.favorite
}

const search = ref('')
const activeFilter = ref('All')
const filters = ['All' , 'Completed', 'Incomplete', 'Favorites']

const filterTasks = computed(() => {
  return tasks.value
    .filter((t) => t.text.toLowerCase().includes(search.value.toLowerCase()))
    .filter((t) => {
      if (activeFilter.value === 'Completed') return t.completed
      if (activeFilter.value === 'Incomplete') return !t.completed
      if (activeFilter.value === 'Favorites') return t.favorite
      return true
    })
})


watch(
  tasks,
  () => {
    localStorage.setItem('tasks', JSON.stringify(tasks.value))
  },
  {deep:true}
)

onMounted(() => {
  const saved = localStorage.getItem('tasks')
  if (saved) {
    tasks.value = JSON.parse(saved)
  }
})

</script>





<style scoped>

.wrapper {
  max-width: 600px;
  margin: 2rem auto;
  font-family: sans-serif;
  text-align: center;
}

.input-row{
  display: flex;
  justify-content: center;
  gap: 0.6rem;
}

.input-row input, .edit-input {
  padding: 12px 5px;
  border-radius: 0.35rem;
  flex-grow: 1;
  border: 1px solid rgb(189, 188, 188);
}

.input-row button {
  padding: 12px 18px;
  border-radius: 0.35rem;
  background-color: rgb(239, 234, 234);
  border: 1px solid rgb(189, 188, 188);
}
.input-row button:hover {
  background-color: gainsboro;
}

.task-list {
  padding: 0;
}
.task-list li {
  display: flex;
  align-items: center;
  gap:4rem;
  list-style: none;
  border-bottom: 1px solid lightgray;
  padding: 12px 0px;
}

.task-list .delete {
  padding: 6px 12px;
  border-radius: 0.35rem;
  background-color: rgb(255, 80, 80);
  border: 1px solid lightgray;
  font-size: larger;
}
.task-list .delete:hover {
  background-color: red;
}

.task-list li span {
  margin: 0px auto;
}
.task-list li.done span {
  text-decoration: line-through;   
  opacity: 0.6; 
}

.fav {
  background-color: rgba(240, 248, 255, 0);
  font-size: 1.7rem;
  padding: 0;
  color:#ffd429fe;
  border: none;
  text-shadow: 1px 1px 2px gold; 
  margin-top: -3px;
}
.fav:hover {
  transform: scale(1.2);
}

.search-input {
  width: 100%;
  padding: 12px 5px;
  border-radius: 0.35rem;
  border: 1px solid rgb(189, 188, 188);
  margin: 1rem 0;
}

.filters {
  display: flex;
  gap:0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

.filters button {
  padding: 0.4rem 0.8rem;
  border-radius: 0.35rem;
  border: 1px solid rgb(189, 188, 188);
}

.filters button.active {
  background-color: #333;
  color: #fff;
  border-color: #333;
}

</style>
