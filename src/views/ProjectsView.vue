<template>
  <div class="w-">
    <h2 class="text-emerald-500">Projects</h2>

    <div>
      <button @click="filterProjects('All')">Alle projekter</button>
      <button v-for="category in categories" :key="category"
        @click=filterProjects(category)
      >{{ category }}</button>
    </div>

    <div class="flex flex-wrap gap-4 p-1 mt-4">
      <div class="bg-emerald-100 p-4 rounded-lg" v-for="project in filteredProjects" :key="project">
        <img :src="project.imageURL" alt="">
        <h2>{{ project.name }}</h2>
        <p>{{ project.description }}</p>
        <p>{{ project.category }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useProjects } from '@/modules/useProjects'

const { projects } = useProjects()

const filteredProjects = ref(projects.value)
const categories = []

projects.value.forEach(project => {
  if (!categories.includes(project.category)) {
    categories.push(project.category)
  }
})

const filterProjects = (category) => {
  if (category === 'All') {
    filteredProjects.value = projects.value
  }
  else {
    filteredProjects.value = projects.value.filter(project => project.category === category)
  }
}

</script>

<style scoped>

</style>
