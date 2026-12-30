import type { Metadata } from 'next'
import { ProjectListPage, projectListMetadata } from '../../../projects/project-list-page'

export const metadata: Metadata = projectListMetadata('development', 'es')

export default function SpanishDevelopmentProjects() {
  return <ProjectListPage category="development" locale="es" />
}
