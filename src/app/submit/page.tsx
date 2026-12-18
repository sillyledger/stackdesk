import type { Metadata } from 'next'
import SubmitForm from './SubmitForm'
import { getEntries } from '../lib/directory'
import { buildCategoryList } from '../lib/categoryList'

export const metadata: Metadata = {
  alternates: { canonical: '/submit' },
  title: 'Submit a tool',
  description: 'Submit a tool to the directory. Free, reviewed by hand.',
}

export default async function SubmitPage() {
  const categories = buildCategoryList(await getEntries()).map((c) => ({
    name: c.name,
    label: c.label,
  }))
  return <SubmitForm categories={categories} />
}
