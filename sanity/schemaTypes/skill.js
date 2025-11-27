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
