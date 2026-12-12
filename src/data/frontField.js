import { SITE, absoluteUrl } from '../seo/siteConfig.js'

const path = '/case-studies/frontfield'
const title = 'frontfield Case Study'
const description = 'How I built frontfield, a WordPress plugin that lets editors select content in a live preview, edit its ACF fields, and check the result at desktop, tablet, and phone sizes.'

export const frontFieldCaseStudy = {
  path,
  title,
  description,
  type: 'article',
  name: 'frontfield',
  heading: ['frontfield'],
  watermark: 'FRONTFIELD',
  category: 'WordPress plugin case study',
  summary: 'Click content in a live page preview, find the ACF field behind it, and edit it in context.',
  facts: [
    ['Role', 'Plugin developer'],
    ['Platform', 'WordPress, ACF, and ACF Pro'],
    ['Status', 'Under review for the WordPress Plugin Directory'],
  ],
  sections: [
    {
      id: 'overview',
      label: 'Project overview',
      heading: 'Edit structured content in context',
      paragraphs: [
        'I built frontfield for WordPress sites that use Advanced Custom Fields (ACF) or ACF Pro. It opens a visual workspace with the rendered page on one side and the page’s ACF fields on the other.',
        'Editors can browse fields by page section or click a piece of ACF-powered content in the preview to jump to its field. The page provides the visual context, and the field panel provides the editable value.',
      ],
    },
    {
      id: 'challenge',
      label: 'The challenge',
      heading: 'Finding the right field on a long page',
      paragraphs: [
        'When I maintained ACF-driven websites, a small change could send me from the live page to Edit Page, then down a long list of fields. The farther down the page the content appeared, the more work it took to find the right input.',
        'A label such as “Button text” can appear in several sections. On the site, I could see exactly which button I needed to change. In the editor, I had to work out whether the corresponding field belonged to Hero, About, or another group.',
      ],
    },
    {
      id: 'contribution',
      label: 'My contribution',
      heading: 'Build an ACF editing workspace inside WordPress',
      paragraphs: [
        'I built frontfield around the point where I was losing time: navigating from rendered content to the field that supplies it. I added an Edit with frontfield action to the WordPress admin bar so logged-in editors could open the workspace from the page they were already viewing.',
        'I built the side-by-side preview and field panel, the collapsible section groups, the interaction that opens a field when its content is selected, and the desktop, tablet, and phone preview controls.',
      ],
    },
    {
      id: 'editor-workflow',
      label: 'Editor workflow',
      heading: 'From the admin bar to the right field',
      steps: [
        {
          title: 'Open the page in frontfield',
          question: 'Where do I start?',
          description: 'Log in to WordPress, visit the page you want to edit, and choose Edit with frontfield in the admin bar near Edit Page. The workspace opens for that page.',
        },
        {
          title: 'Find the section or click the content',
          question: 'Which field controls this button?',
          description: 'Open a collapsible group such as Hero or About in the field panel, or click the ACF-powered button directly in the preview. The plugin opens the matching group and takes you to the field behind that button.',
        },
        {
          title: 'Edit and review the change',
          question: 'How does the new value look in the page?',
          description: 'Change the value in the field panel and inspect the result in the live preview. For example, edit a button label and see how the longer or shorter text fits next to the surrounding content.',
        },
        {
          title: 'Check desktop, tablet, and phone',
          question: 'Does the change still fit on a smaller screen?',
          description: 'Switch preview sizes inside the workspace. A heading or button label can look fine at desktop width and wrap on a phone, so the editor can check all three sizes while the field is still in view.',
        },
      ],
    },
    {
      id: 'design-decisions',
      label: 'Design decisions',
      heading: 'Let editors start where they already are',
      entries: [
        { title: 'Start with the visible element', description: 'Clicking rendered content works well when the editor knows what needs to change but has no reason to know its ACF field name.' },
        { title: 'Keep the field groups visible', description: 'Collapsible groups give editors a second way to navigate. Someone working through an entire section can open its fields together and collapse the rest.' },
        { title: 'Preview at the point of editing', description: 'Putting responsive previews next to the fields makes it possible to check how content fits while deciding what to write.' },
      ],
    },
    {
      id: 'outcome',
      label: 'Outcome',
      heading: 'A shorter path from seeing an issue to editing it',
      paragraphs: [
        'For a one-off change, the editor can go straight from a visible heading or button to its field. For a larger edit, they can work through a full section in the sidebar. Both approaches keep the page visible for reference.',
        'The plugin brings this workflow to both ACF and ACF Pro sites. It gives editors a visual entry point into the structured fields the site already uses.',
      ],
    },
    {
      id: 'release',
      label: 'Release status',
      heading: 'WordPress Plugin Directory review',
      paragraphs: [
        'The frontfield plugin is under review for the WordPress Plugin Directory. I’ll add the directory listing here once it is available.',
      ],
    },
  ],
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url: absoluteUrl(path),
    author: { '@type': 'Person', name: SITE.author, url: SITE.url },
  },
}
