import type { Metadata } from 'next'
import { ProjectListPage, projectListMetadata } from '../project-list-page'

export const metadata: Metadata = projectListMetadata('development', 'en')

export default function EnglishDevelopmentProjects() {
  return <ProjectListPage category="development" locale="en" />
}
