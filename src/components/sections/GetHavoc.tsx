import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  product,
  resolvePlatformAvailability,
  type PlatformId,
} from '../../config/product'
import { usePrefersReducedMotion } from '../motion/useReducedMotion'
import './GetHavoc.css'

gsap.registerPlugin(ScrollTrigger)

export function GetHavoc() {
  const { distribution } = product
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformId | ''>('')
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  const sectionRef = useRef<HTMLElement>(null)
  const copyTimerRef = useRef<number | null>(null)
  const reducedMotion = usePrefersReducedMotion()

  const availability = resolvePlatformAvailability(distribution, selectedPlatform)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section || reducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.download__copy, .download__panel',
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            once: true,
          },
        },
      )
    }, section)

    return () => ctx.revert()
  }, [reducedMotion])

  async function handleCopyCommand() {
    if (!availability.command) return
    try {
      await navigator.clipboard.writeText(availability.command)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('failed')
    }
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current)
    copyTimerRef.current = window.setTimeout(() => setCopyStatus('idle'), 2600)
  }

  return (
    <section
      ref={sectionRef}
      className="download"
      id="download"
      tabIndex={-1}
      aria-labelledby="download-heading"
    >
      <div className="container download__inner">
        <div className="download__copy">
          <div className="download__title-wrap">
            <h2 id="download-heading" className="download__title">
              Get HAVOC.
            </h2>
            <svg className="download__rays" viewBox="0 0 56 48" aria-hidden="true">
              <g stroke="#E4543C" strokeWidth="5.5" strokeLinecap="round">
                <line x1="8" y1="34" x2="10" y2="10" />
                <line x1="20" y1="38" x2="36" y2="12" />
                <line x1="26" y1="44" x2="48" y2="34" />
              </g>
            </svg>
          </div>
          <p className="download__subtitle">Get started with your verification workflow.</p>
          {(distribution.releaseVersion || distribution.license) && (
            <p className="download__meta">
              {distribution.releaseVersion && <span>Version {distribution.releaseVersion}</span>}
              {distribution.releaseVersion && distribution.license && <span aria-hidden="true"> · </span>}
              {distribution.license && <span>{distribution.license}</span>}
            </p>
          )}
        </div>

        <div className="download__panel">
          <label className="download__label" htmlFor="platform-select">
            Choose platform
          </label>
          <div className="download__select-wrap">
            <select
              id="platform-select"
              className="download__select"
              value={selectedPlatform}
              onChange={(event) => setSelectedPlatform(event.target.value as PlatformId | '')}
            >
              <option value="">Select a platform</option>
              {distribution.platformOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
            <svg className="download__chevron" viewBox="0 0 20 20" aria-hidden="true">
              <path
                d="m5 7.5 5 5 5-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {availability.canDownload && availability.downloadUrl ? (
            <a className="btn btn--primary download__button" href={availability.downloadUrl}>
              <svg className="download__icon" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M4.5 18.5v1a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Download HAVOC</span>
            </a>
          ) : (
            <button
              type="button"
              className="btn btn--primary download__button"
              disabled
              aria-disabled="true"
            >
              <svg className="download__icon" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M4.5 18.5v1a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Release unavailable</span>
            </button>
          )}

          <p className="download__status" role="status" aria-live="polite">
            {availability.message}
          </p>

          {availability.command && (
            <div className="download__command">
              <code>{availability.command}</code>
              <button type="button" onClick={handleCopyCommand}>
                {copyStatus === 'copied'
                  ? 'Copied'
                  : copyStatus === 'failed'
                    ? 'Copy failed'
                    : 'Copy'}
              </button>
            </div>
          )}

          {distribution.prerequisites.length > 0 && (
            <div className="download__prereqs">
              <span className="download__prereqs-label">Prerequisites</span>
              <ul>
                {distribution.prerequisites.map((req) => (
                  <li key={req}>{req}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="download__links">
            {distribution.documentationUrl ? (
              <a className="download__doc-link" href={distribution.documentationUrl} rel="noreferrer">
                <DocIcon />
                <span>Installation guide <span aria-hidden="true">↗</span></span>
              </a>
            ) : (
              <span className="download__doc-pending">
                <DocIcon />
                <span>Installation guide pending</span>
              </span>
            )}

            <span className="download__links-sep" aria-hidden="true">|</span>

            {distribution.releaseNotesUrl ? (
              <a className="download__doc-link" href={distribution.releaseNotesUrl} rel="noreferrer">
                <DocIcon />
                <span>Release notes <span aria-hidden="true">↗</span></span>
              </a>
            ) : (
              <span className="download__doc-pending">
                <DocIcon />
                <span>Release notes pending</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function DocIcon() {
  return (
    <svg className="download__doc-icon" viewBox="0 0 20 20" aria-hidden="true">
      <path
        d="M5 2.5h6.5l3.5 3.5V17a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M7.5 10h5M7.5 13.5h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}
