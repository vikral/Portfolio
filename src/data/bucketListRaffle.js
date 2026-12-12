import { SITE, absoluteUrl } from '../seo/siteConfig.js'

const path = '/case-studies/bucket-list-raffle'
const title = 'BucketListRaffle Case Study'
const description = 'How I built a WooCommerce raffle website with number and word entries, checkout, custom dashboards, and winner notifications.'

export const bucketListRaffleCaseStudy = {
  path,
  title,
  description,
  type: 'article',
  name: 'BucketListRaffle',
  heading: ['BucketList', 'Raffle'],
  watermark: 'BUCKETLIST',
  category: 'WooCommerce case study',
  summary: 'A raffle website where players could choose an entry, pay at checkout, and return to see who won.',
  facts: [
    ['Role', 'Web Developer'],
    ['Platform', 'WordPress and WooCommerce'],
    ['Custom work', 'Raffle plugins and dashboards'],
  ],
  sections: [
    {
      id: 'overview',
      label: 'Project overview',
      heading: 'One website for multiple raffle formats',
      paragraphs: [
        'I built BucketListRaffle as a website where people could log in, browse existing raffles, and enter a round by picking a number or a word, depending on the raffle. They could then check out and pay through WooCommerce.',
        'The site also handled what happens after checkout. Administrators could configure raffles and record winning outcomes, winners received an email, and visitors could return to check who won the previous round.',
      ],
    },
    {
      id: 'challenge',
      label: 'The challenge',
      heading: 'Connect paid entries to results',
      paragraphs: [
        'A player needs to know which raffle they are entering and what they are choosing before they pay. Number and word raffles use different entry options, while both need a checkout flow that makes the purchase clear.',
        'The operator needs to manage multiple raffles, set up their entry options, and record an outcome against the correct round. Players then need a way to find the result after the raffle has ended.',
      ],
    },
    {
      id: 'contribution',
      label: 'My contribution',
      heading: 'WooCommerce checkout and custom raffle plugins',
      paragraphs: [
        'I built the login and navigation flow, connected raffle entries to WooCommerce checkout, and created custom plugins for the raffle-specific behavior. My work included the custom dashboard, back-office raffle settings, winner notifications, and the results visitors could see on the site.',
      ],
    },
    {
      id: 'player-journey',
      label: 'Player journey',
      heading: 'From signing in to checking the result',
      steps: [
        {
          title: 'Sign in and find a raffle',
          question: 'What can I play right now?',
          description: 'Players could log in and navigate to the available raffles. They could choose which raffle to enter based on the options offered for that round.',
        },
        {
          title: 'Pick a number or a word',
          question: 'What am I entering this round with?',
          description: 'The raffle determined the selection players made. A number raffle presented number choices, while a word raffle let the player select a word.',
        },
        {
          title: 'Check out and pay',
          question: 'How do I complete my entry?',
          description: 'After making their selection, players could continue to WooCommerce checkout and pay for their entry.',
        },
        {
          title: 'Check the winner',
          question: 'What happened after the round ended?',
          description: 'Winners received an email, and players could return to the website to see who won the previous round.',
        },
      ],
    },
    {
      id: 'admin-dashboard',
      label: 'Custom dashboard',
      heading: 'Configure raffles and record winning outcomes',
      entries: [
        { title: 'Set up the round', description: 'The back office let administrators set the numbers, words, or other choices offered by a raffle.' },
        { title: 'Record the outcome', description: 'Administrators could set the winning number or other winning selection for a round and identify the winner in the back office.' },
        { title: 'Notify winners and display results', description: 'The winner received an email notification. The website also gave returning visitors a place to check the previous round’s winner.' },
      ],
    },
    {
      id: 'implementation',
      label: 'Implementation',
      heading: 'Use WooCommerce for payment and plugins for raffle rules',
      paragraphs: [
        'WooCommerce provided the checkout and payment flow. The custom plugins handled the parts specific to BucketListRaffle: configuring entry choices, presenting the right selection for each raffle, managing outcomes, and notifying winners.',
        'The website brought the two sides together. What began as a choice on a raffle page continued through a paid entry. After the round, the recorded outcome could be shared with the winner by email and viewed on the website.',
      ],
    },
    {
      id: 'outcome',
      label: 'Outcome',
      heading: 'A complete flow for players and operators',
      paragraphs: [
        'Players could enter different types of raffles, pay on the site, and check results afterward. Operators could manage entry options and outcomes for different rounds from the back office.',
      ],
    },
    {
      id: 'takeaways',
      label: 'Takeaways',
      heading: 'Plan for what happens after checkout',
      paragraphs: [
        'Checkout closes the purchase, while the raffle ends with a result. The project needed a way for operators to complete the round, communicate with winners, and give everyone else a place to check the result.',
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
