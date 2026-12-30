/*
 * A picture that fills a project frame: the laptop, phone and tablet on development case studies,
 * the gallery cards, and the home cards. Pictures live in public/projects/<slug>/.
 */
import Image from 'next/image'
import styles from './project-image.module.css'

type ProjectImageProps = {
  src: string
  /** Pictures next to a caption can keep the default empty alt text. */
  alt?: string
  className?: string
}

export function ProjectImage({ src, alt = '', className = '' }: ProjectImageProps) {
  return (
    <div className={`${styles.shot} ${className}`}>
      <Image src={src} alt={alt} fill sizes="(max-width: 760px) 100vw, 50vw" />
    </div>
  )
}
