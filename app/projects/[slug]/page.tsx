import type { Metadata } from 'next'
import { projectSlugs } from '../project-data'
import { ProjectPage, projectMetadata } from '../project-page'

type ProjectPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  return projectMetadata(slug, 'en')
}

export default async function EnglishProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  return <ProjectPage slug={slug} locale="en" />
}
