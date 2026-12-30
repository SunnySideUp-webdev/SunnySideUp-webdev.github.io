import type { Metadata } from 'next'
import { projectSlugs } from '../../../projects/project-data'
import { ProjectPage, projectMetadata } from '../../../projects/project-page'

type ProjectPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  return projectMetadata(slug, 'es')
}

export default async function SpanishProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  return <ProjectPage slug={slug} locale="es" />
}
