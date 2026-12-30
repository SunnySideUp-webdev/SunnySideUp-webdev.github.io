import type { Metadata } from 'next'
import { ProjectListPage, projectListMetadata } from '../project-list-page'

export const metadata: Metadata = projectListMetadata('design', 'en')

export default function EnglishDesignProjects() {
  return <ProjectListPage category="design" locale="en" />
}
