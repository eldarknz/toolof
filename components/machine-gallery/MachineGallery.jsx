import React, { useState, useEffect, useCallback } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import styles from './MachineGallery.module.scss'

export default function MachineGallery({ images = [], alt = 'Machine image' }) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [emblaMainRef, emblaMainApi] = useEmblaCarousel({ loop: true, align: 'center' })
  const [emblaThumbsRef, emblaThumbsApi] = useEmblaCarousel({
    containScroll: 'keepSnaps',
    dragFree: true
  })

  const onThumbClick = useCallback(
    (index) => {
      if (!emblaMainApi || !emblaThumbsApi) return
      emblaMainApi.scrollTo(index)
    },
    [emblaMainApi, emblaThumbsApi]
  )

  const onSelect = useCallback(() => {
    if (!emblaMainApi || !emblaThumbsApi) return
    setSelectedIndex(emblaMainApi.selectedScrollSnap())
    emblaThumbsApi.scrollTo(emblaMainApi.selectedScrollSnap())
  }, [emblaMainApi, emblaThumbsApi])

  useEffect(() => {
    if (!emblaMainApi) return
    onSelect()
    emblaMainApi.on('select', onSelect).on('reInit', onSelect)
  }, [emblaMainApi, onSelect])

  return (
    <div className={styles.embla}>
      {/* Основной слайдер */}
      <div className={styles.emblaViewport} ref={emblaMainRef}>
        <div className={styles.emblaContainer}>
          {images.map((img, i) => (
            <div className={styles.emblaSlide} key={i}>
              <img
                src={img}
                alt={`${alt} ${i + 1}`}
                className={styles.emblaSlideImg}
                onError={(e) =>
                  (e.currentTarget.src = '/images/machine_placeholder.png')
                }
              />
            </div>
          ))}
        </div>
      </div>

      {/* Миниатюры */}
      <div className={styles.emblaThumbs}>
        <div className={styles.emblaThumbsViewport} ref={emblaThumbsRef}>
          <div className={styles.emblaThumbsContainer}>
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => onThumbClick(i)}
                type="button"
                className={`${styles.emblaThumb} ${
                  i === selectedIndex ? styles.isSelected : ''
                }`}
              >
                <img
                  src={img}
                  alt={`${alt} thumbnail ${i + 1}`}
                  className={styles.emblaThumbImg}
                  onError={(e) =>
                    (e.currentTarget.src = '/images/machine_placeholder.png')
                  }
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
