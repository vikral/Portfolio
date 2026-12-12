import { SITE, absoluteUrl } from '../seo/siteConfig.js'
import { bucketListRaffleCaseStudy } from './bucketListRaffle.js'
import { frontFieldCaseStudy } from './frontField.js'

const path = '/case-studies/bluerose-publishers'
const title = 'BlueRose Publishers Case Study'
const description = 'How I built the BlueRose Publishers website, including a custom author dashboard for tracking book sales and royalties and a calculator for estimating publishing costs and royalties.'

export const blueRoseCaseStudy = {
  path,
  title,
  description,
  type: 'article',
  name: 'BlueRose Publishers',
  heading: ['BlueRose', 'Publishers'],
  watermark: 'BLUEROSE',
  category: 'Web development case study',
  summary: 'A self-publishing website with a custom dashboard for book sales and royalties, plus a calculator for estimating costs before publication.',
  facts: [
    ['Role', 'Web Developer'],
    ['Period', '2021–2023'],
    ['Audience', 'Prospective and onboarded authors'],
  ],
  sections: [
    {
      id: 'overview',
      label: 'Project overview',
      heading: 'A website for the decisions before publication',
      paragraphs: [
        'BlueRose Publishers offers self-publishing services including editing, book design, formatting, and distribution. Its public website helps authors understand what each service does and how to get started.',
        'The website serves authors throughout the publishing process. A first-time author can explore services, estimate costs, and get in touch. After onboarding, authors can use their dashboard on the same website to see how their books are selling and how much royalty they have earned.',
      ],
    },
    {
      id: 'challenge',
      label: 'The challenge',
      heading: 'Make a complex process easier to navigate',
      paragraphs: [
        'Terms such as interior design, print-on-demand, and distribution describe different decisions. A package name only becomes useful once an author understands what its services cover.',
        'Authors also need to understand the financial side at two points. Before publication, they need to know how production choices affect cost and estimated royalties. Once their book is selling, they need to see how many copies sold and what they earned.',
      ],
    },
    {
      id: 'contribution',
      label: 'My contribution',
      heading: 'Website development at BlueRose',
      paragraphs: [
        'I built the BlueRose Publishers website during my time as a web developer at BlueRose. I also built the custom author dashboard and the royalty calculator as part of that website.',
        'My work at BlueRose also included theme and plugin customization across the publisher’s web projects.',
      ],
    },
    {
      id: 'journey',
      label: 'The author journey',
      heading: 'From researching options to tracking sales',
      steps: [
        {
          title: 'Understand self-publishing',
          question: 'What help do I need to turn my manuscript into a book?',
          description: 'The services page explains book preparation with examples of cover design and interior formatting. The FAQ describes what happens after an author submits a sample, including editing, design, formatting, and printing.',
          link: { label: 'Explore publishing services', url: 'https://bluerosepublishers.com/our-services/' },
        },
        {
          title: 'Choose a publishing plan',
          question: 'Can I get help with only the parts I need?',
          description: 'Authors can start with a package or build a customized plan. The FAQ gives an example of adding editing to an existing package, which makes the options more concrete for someone who has already arranged other services.',
          link: { label: 'Read the publishing FAQ', url: 'https://bluerosepublishers.com/faqs/' },
        },
        {
          title: 'Estimate cost and royalties',
          question: 'How do my book’s format and paper choices affect the numbers?',
          description: 'Authors could use the royalty calculator to estimate the cost and potential royalty for their book. They could change production choices such as the binding, page count, and paper type to see how the estimates changed.',
        },
        {
          title: 'Talk to a consultant',
          question: 'Who can help me decide what to do next?',
          description: 'The inquiry form collects a name, email, phone number, and a description of the book. The author can make contact even if they are still deciding which services they need.',
          link: { label: 'See the public inquiry form', url: 'https://bluerosepublishers.com/our-services/' },
        },
        {
          title: 'Track published books',
          question: 'How many copies have sold, and what have I earned?',
          description: 'Once onboarded, authors could open their custom dashboard on the website to review copies sold and royalties earned for their books.',
        },
      ],
    },
    {
      id: 'dashboard-and-calculator',
      label: 'Features I built',
      heading: 'Author dashboard and royalty calculator',
      entries: [
        { title: 'Custom author dashboard', description: 'I built a dashboard where onboarded authors could check how many copies of each book had sold and see the corresponding royalties. Authors could return to the website to check their sales and earnings.' },
        { title: 'Book cost and royalty calculator', description: 'I built a calculator that used book specifications such as hardcover or other binding options, page count, and paper type to estimate production cost and royalty. Authors could compare configurations before deciding how to produce their book.' },
      ],
    },
    {
      id: 'design-decisions',
      label: 'Design decisions',
      heading: 'Give each page a job',
      entries: [
        { title: 'Make services tangible', description: 'Cover and layout examples help authors connect a service name with the work it produces.' },
        { title: 'Keep common questions easy to find', description: 'A dedicated FAQ covers process questions such as manuscript evaluation and printing, while the services page can focus on the work available.' },
        { title: 'Leave room for a conversation', description: 'The inquiry form lets authors describe their book in their own words, giving the team context that a package selection alone would miss.' },
        { title: 'Show the numbers when they matter', description: 'The calculator helps an author compare estimated costs and royalties before committing to a format. The dashboard answers the questions that come after publication with recorded sales and royalties earned.' },
      ],
    },
    {
      id: 'outcome',
      label: 'Outcome',
      heading: 'From comparing formats to tracking earnings',
      paragraphs: [
        'Authors could use one website to explore services, estimate the cost of producing their book, and contact the publisher. After onboarding and publication, they could return to see how many copies sold and how much royalty they earned.',
      ],
    },
    {
      id: 'takeaways',
      label: 'Takeaways',
      heading: 'Show the work behind the service',
      paragraphs: [
        'The calculator and dashboard answer different questions about the same book. Before publication, authors need estimates they can compare as they change the format. After publication, they need copies sold and royalties earned for a specific title. Giving each task its own place on the website makes it easier to find the right number.',
      ],
    },
    {
      id: 'references',
      label: 'Project references',
      heading: 'Explore BlueRose',
      links: [
        { label: 'Publishing services and inquiry form', url: 'https://bluerosepublishers.com/our-services/' },
        { label: 'Frequently asked publishing questions', url: 'https://bluerosepublishers.com/faqs/' },
        { label: 'Current publishing packages', url: 'https://publish.bluerosepublishers.com/global' },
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

export const caseStudies = [blueRoseCaseStudy, bucketListRaffleCaseStudy, frontFieldCaseStudy]
