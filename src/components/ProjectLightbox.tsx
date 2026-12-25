import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'

type Props = {
  index: number
  slides: { src: string; alt: string; title: string; description: string }[]
  onClose: () => void
}

/** Loaded lazily on first screenshot click, keeping it out of the main bundle. */
export default function ProjectLightbox({ index, slides, onClose }: Props) {
  return (
    <Lightbox
      open={index >= 0}
      close={onClose}
      index={index}
      slides={slides}
      controller={{ closeOnBackdropClick: true }}
      styles={{
        container: { backgroundColor: 'rgba(0, 0, 0, 0.92)' },
      }}
    />
  )
}
