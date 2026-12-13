import type { Metadata } from 'next'
import { MedicalContentCoursePage } from '../../../components/Page'

export const metadata: Metadata = {
  title: 'كورس صناعة المحتوى الطبي — أكاديمية كود بلو',
  description:
    'اثنتا عشرة جلسة مباشرة، ثلاثة مدرّبين، وتكليف بعد كل جلسة تقريباً. للأطباء الذين محتواهم صحيح ومع ذلك لا يراه أحد.',
}

export default function CourseAr() {
  return <MedicalContentCoursePage lang="ar" />
}
