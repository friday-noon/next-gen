import Link from 'next/link';
import Navigation from '@/components/Navigation';
import { 
  UserGroupIcon, 
  CalendarIcon, 
  ChatBubbleLeftRightIcon,
  AcademicCapIcon 
} from '@heroicons/react/24/outline';

const features = [
  {
    name: 'Study Groups',
    description: 'Create or join study groups based on subjects and topics.',
    icon: UserGroupIcon,
  },
  {
    name: 'Real-time Collaboration',
    description: 'Work together with shared whiteboards and document editing.',
    icon: ChatBubbleLeftRightIcon,
  },
  {
    name: 'Session Scheduling',
    description: 'Plan and organize study sessions with your groups.',
    icon: CalendarIcon,
  },
  {
    name: 'Progress Tracking',
    description: 'Monitor your study time and achievements.',
    icon: AcademicCapIcon,
  },
];

export default function Home() {
  return (
    <div className="bg-white dark:bg-slate-900 min-h-screen">
      <Navigation />
      
      <div className="relative isolate overflow-hidden">
        {/* Animated background mesh */}
        <div className="absolute inset-0 gradient-mesh opacity-60 dark:opacity-40" />
        
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8 relative z-10">
          <div className="mx-auto max-w-2xl text-center animate-fade-in">
            <div className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-primary-600 dark:text-primary-400">
              <span className="text-2xl">∞</span>
              <span>Created by ogx</span>
            </div>
            <h1 className="text-5xl font-bold tracking-tight bg-gradient-primary bg-clip-text text-transparent sm:text-7xl mb-6">
              Learn Without Limits
            </h1>
            <p className="mt-6 text-xl leading-8 text-gray-700 dark:text-gray-300">
              Experience the future of collaborative learning. Join a vibrant community, connect in real-time, and unlock your full potential with Any.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/auth/signin"
                className="group relative overflow-hidden rounded-xl bg-gradient-primary px-8 py-4 text-base font-semibold text-white shadow-glow transition-all hover:shadow-glow-lg hover:scale-105"
              >
                Get started
              </Link>
              <Link href="/about" className="text-sm font-semibold leading-6 text-gray-900">
                Learn more <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-indigo-600">Study Smarter</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Everything you need to excel in your studies
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Our platform provides all the tools and features you need to make your study sessions more productive and enjoyable.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.name} className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                  <feature.icon className="h-5 w-5 flex-none text-indigo-600" aria-hidden="true" />
                  {feature.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">{feature.description}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
