const project = {
    name: 'project',
    title: 'Projects',
    type: 'document',
    fields: [
        {
            name: 'title',
            title: 'Title',
            description: 'Title of the project',
            type: 'string',
        },
        {
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {source: 'title'}
        },
        {
            name: 'image',
            title: 'Image',
            type: 'image',
            options: {hotspot: true},
        },
        {
            name: 'summary',
            title: 'Summary',
            type: 'string',
        },
        {
            name: 'technologies',
            title: 'Technologes',
            type: 'array',
            of: [{ type: 'reference', to: { type: 'skill'}}],
        },
        {
            name: 'linkToBuild',
            title: 'LinkToBuild',
            description: 'Main link: a live demo if there is one, otherwise the GitHub repo',
            type: 'url',
        },
        {
            name: 'linkToCode',
            title: 'Link to code',
            description: 'Optional GitHub link, shown next to the live demo link',
            type: 'url',
        },
        {
            name: 'linkToBuildLabel',
            title: 'Main link label',
            description: 'Optional text for the main link, e.g. "Frontend code". Leave empty for "Live demo" or "View code on GitHub"',
            type: 'string',
        },
        {
            name: 'linkToCodeLabel',
            title: 'Code link label',
            description: 'Optional text for the code link, e.g. "Backend code". Leave empty for "View code on GitHub"',
            type: 'string',
        },
        {
            name: 'linkToCaseStudy',
            title: 'Link to case study',
            description: 'Optional page on this site, e.g. /case-studies/40-cakes',
            type: 'string',
        },
    ]
}

export default project;