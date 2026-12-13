import type { Metadata } from 'next'
import { HomePage } from '../components/Page'

export const metadata: Metadata = {
  title: 'أكاديمية كود بلو — تدريب لأهل المهن الطبية',
  description:
    'الذراع التدريبي لـ Code Blue Marketing Solutions. كورسات عملية للأطباء: صناعة المحتوى الطبي، وإنشاء العروض التقديمية بالذكاء الاصطناعي.',
}

export default function HomeAr() {
  return <HomePage lang="ar" />
}
