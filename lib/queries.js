export const SKILLS_QUERY = `
  *[_type == "skill"] | order(name asc) {
    _id,
    name,
    icon,
    logo,
    proficiency
  }
`;


export const PROJECTS_QUERY = `
  *[_type == "project"] | order(order asc) {
    _id,
    title,
    description,
    techStack,
    image,
    githubUrl,
    liveUrl,
    order
  }
`;


export const EXPERIENCE_QUERY = `
  *[_type == "experience"] | order(startDate desc) {
    _id,
    company,
    role,
    duration,
    startDate,
    endDate,
    responsibilities
  }
`;

