<template>
  <div class="about">
    <h1>This is an my projects</h1>
    <button @click="sortProjects()">Sort stuff</button>
    <div v-for="project in projects" :key="project">
      <img :src="project.imageURL" alt="">
      <h2> {{ project.name }}</h2>
      <p v-if="!project.description">{{ project.description }}</p>
      <ul>
        <li>
          {{ project.teammember }}
        </li>
      </ul>

      <p>Category: {{ project.category }}</p>
      <p>ID: {{ project.id }}</p>
    </div>
  </div>
</template>


<script setup>
import { useProjects } from '@/modules/useProjects';
const { projects } = useProjects()

let sortProjects = () => {
  projects.value.sort((a, b) => a.name.localeCompare(b.name))
}



</script>


<style>
@media (min-width: 1024px) {
  .about {
    min-height: 100vh;
    display: flex;
    align-items: center;
  }
}
</style>
