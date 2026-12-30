import type { Metadata } from 'next'
import { ProjectListPage, projectListMetadata } from '../../../projects/project-list-page'

export const metadata: Metadata = projectListMetadata('design', 'es')

export default function SpanishDesignProjects() {
  return <ProjectListPage category="design" locale="es" />
}
