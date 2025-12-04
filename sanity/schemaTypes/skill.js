export default {
  name: 'skill',
  title: 'Skill',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Skill Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'icon', // New field for an icon string (e.g., 'FaReact', 'SiNextdotjs')
      title: 'Icon/Logo Name',
      type: 'string',
      description: 'e.g., The class name or identifier for a technology icon (e.g., from react-icons).',
    },
    {
      name: 'logo', // New field for an actual image file upload
      title: 'Logo Image',
      type: 'image',
      description: 'Upload the logo image for this skill (optional).',
      options: {
        hotspot: true, // Allows cropping/focusing on the image
      },
    },
    {
      name: 'proficiency',
      title: 'Proficiency Level',
      type: 'string',
      options: {
        list: [
          { title: 'Beginner', value: 'beginner' },
          { title: 'Intermediate', value: 'intermediate' },
          { title: 'Advanced', value: 'advanced' },
          { title: 'Expert', value: 'expert' },
        ],
      },
    },
  ],
};