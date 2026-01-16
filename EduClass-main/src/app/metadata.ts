import { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Any - Next-Gen Learning Platform',
    template: '%s | Any'
  },
  description: 'Revolutionize your learning experience with Any - a cutting-edge collaborative platform by ogx',
  keywords: ['learning', 'education', 'collaboration', 'study groups', 'online learning'],
  authors: [{ name: 'ogx' }],
  creator: 'ogx',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://any.app',
    title: 'Any - Next-Gen Learning Platform',
    description: 'Revolutionize your learning experience',
    siteName: 'Any',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Any - Next-Gen Learning Platform',
    description: 'Revolutionize your learning experience',
    creator: '@ogx',
  },
};
 