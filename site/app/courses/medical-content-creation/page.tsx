import type { Metadata } from 'next'
import { MedicalContentCoursePage } from '../../components/Page'

export const metadata: Metadata = {
  title: 'Medical Content Creation Course — Code Blue Academy',
  description:
    'Twelve live sessions, three instructors, an assignment after almost every one. For doctors whose content is correct and still ignored.',
}

export default function Course() {
  return <MedicalContentCoursePage lang="en" />
}
