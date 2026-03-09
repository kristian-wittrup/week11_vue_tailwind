import { ref } from 'vue';

export const useProjects = () => {
  const projects = ref([
    {
      id: 1,
      name: "Web development project",
      description: "This is a project about Web Dev",
      category: 'Web Development',
      imageURL: "https://picsum.photos/200/300",
      teammember: ["TheDude", "Santa", "Judas"]
    },
    {
      id: 2,
      name: "Another Web Dev project",
      description: "Web Dev is hamburglers",
      category: 'Web Development',
      imageURL: "https://picsum.photos/200/300",
      teammember: ["TheDude", "Santa", "Judas"]
    },
    {
      id: 3,
      name: "Design in Figma",
      description: "Figma project - apparently i suck at Figma",
      category: 'Design',
      imageURL: "https://picsum.photos/200/300",
      teammember: ["TheDude", "Santa", "Judas"]
    },
    {
      id: 4,
      name: "business card",
      category: "illustrator",
      description: "",
      imageURL: "https://picsum.photos/200/300",
      teammember: [],
      linkToGitHub: ""
    }
  ])

  return {
    projects
  }
}
