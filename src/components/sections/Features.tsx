import { useRef, useState } from 'react'
import { Section } from '@/components/layout/Section'
import { FadeIn } from '@/components/ui/TextReveal'
import { cn } from '@/lib/utils'

interface FeatureGroup {
    id: string
    label: string
    lead: string
    screen: { src: string; alt: string; caption: string; width: number; height: number; desktop?: boolean }
    items: { title: string; description: string }[]
}

const groups: FeatureGroup[] = [
    {
        "id": "watch",
        "label": "Watch",
        "lead": "The Flow player, in your browser.",
        "screen": {
            "src": "screenshots/desktop/Watch.webp",
            "alt": "Original Flow Desktop video player",
            "caption": "Flow Desktop · upstream interface reference",
            "width": 1915,
            "height": 1020,
            "desktop": true
        },
        "items": [
            {
                "title": "Adaptive playback",
                "description": "DASH, SABR and HLS with quality and codec selection."
            },
            {
                "title": "SponsorBlock & DeArrow",
                "description": "Skip community-marked segments and use alternative titles and thumbnails."
            },
            {
                "title": "Picture-in-Picture",
                "description": "Keep watching while browsing, where your browser supports it."
            },
            {
                "title": "Shorts",
                "description": "A dedicated vertical feed with descriptions and comments."
            },
            {
                "title": "Chapters & subtitles",
                "description": "Seek previews, chapters, playback speed and subtitle controls."
            },
            {
                "title": "Downloads",
                "description": "Save supported direct audio and video streams as files."
            }
        ]
    },
    {
        "id": "listen",
        "label": "Listen",
        "lead": "YouTube Music, without a separate app.",
        "screen": {
            "src": "screenshots/desktop/Music.webp",
            "alt": "Original Flow Desktop music interface",
            "caption": "Flow Desktop · upstream interface reference",
            "width": 1915,
            "height": 1020,
            "desktop": true
        },
        "items": [
            {
                "title": "Music home",
                "description": "Browse artists, albums, playlists and search."
            },
            {
                "title": "Queues",
                "description": "Manage your listening queue, with shuffle and repeat."
            },
            {
                "title": "Lyrics",
                "description": "Read lyrics while listening."
            },
            {
                "title": "Persistent player",
                "description": "Browse the interface while music plays."
            }
        ]
    },
    {
        "id": "yours",
        "label": "Yours",
        "lead": "Your library stays on your own instance.",
        "screen": {
            "src": "screenshots/desktop/ControlCenter.webp",
            "alt": "Original Flow Desktop Control Center",
            "caption": "Flow Desktop · upstream interface reference",
            "width": 1915,
            "height": 1020,
            "desktop": true
        },
        "items": [
            {
                "title": "FlowNeuro",
                "description": "Personalized recommendations on your server."
            },
            {
                "title": "Library",
                "description": "Subscriptions, playlists, Watch Later and history."
            },
            {
                "title": "Your preferences",
                "description": "Customize the original Flow interface and player."
            },
            {
                "title": "Import & export",
                "description": "Supported NewPipe subscriptions, settings and history."
            }
        ]
    },
    {
        "id": "everywhere",
        "label": "Everywhere",
        "lead": "One server. Your browser of choice.",
        "screen": {
            "src": "screenshots/desktop/Home.webp",
            "alt": "Original Flow Desktop home feed",
            "caption": "Flow Desktop · upstream interface reference",
            "width": 1915,
            "height": 1020,
            "desktop": true
        },
        "items": [
            {
                "title": "Self-hosted",
                "description": "Run on your own Linux server or a computer."
            },
            {
                "title": "Desktop and mobile",
                "description": "A responsive browser interface; Safari compatibility is still being tested."
            },
            {
                "title": "Web playback",
                "description": "Direct CDN when supported, with a server relay fallback."
            },
            {
                "title": "PWA",
                "description": "Installable interface and static asset caching are being tested."
            }
        ]
    }
]

export function Features() {
    const [active, setActive] = useState(0)
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

    const onTabKeyDown = (e: React.KeyboardEvent, index: number) => {
        const keys: Record<string, number> = {
            ArrowRight: (index + 1) % groups.length,
            ArrowLeft: (index - 1 + groups.length) % groups.length,
            Home: 0,
            End: groups.length - 1,
        }
        if (!(e.key in keys)) return
        e.preventDefault()
        setActive(keys[e.key])
        tabRefs.current[keys[e.key]]?.focus()
    }

    return (
        <Section id="features" fullHeight={false} className="bg-bg-primary border-b border-border-subtle py-24 md:py-32">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <FadeIn>
                    <div className="mb-12 md:mb-16 max-w-3xl">
                        <p className="kicker mb-4">02 &middot; Features</p>
                        <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.035em] leading-[1.02] text-text-primary mb-6">
                            Everything on your terms.
                        </h2>
                        <p className="text-lg text-text-secondary leading-relaxed">
                            Watching, listening, discovering: Flow Web brings the original interface to your browser with
                            privacy, control, and playback that stays out of your way.
                        </p>
                    </div>
                </FadeIn>

                <FadeIn delay={0.05}>
                    <div role="tablist" aria-label="Feature groups" className="flex flex-wrap gap-x-2 border-b border-border-subtle">
                        {groups.map((group, i) => (
                            <button
                                key={group.id}
                                ref={el => { tabRefs.current[i] = el }}
                                id={`features-tab-${group.id}`}
                                type="button"
                                role="tab"
                                aria-selected={active === i}
                                aria-controls={`features-panel-${group.id}`}
                                tabIndex={active === i ? 0 : -1}
                                onClick={() => setActive(i)}
                                onKeyDown={e => onTabKeyDown(e, i)}
                                className={cn(
                                    '-mb-px flex items-baseline gap-2 border-b-2 px-3 md:px-4 pt-2 pb-3.5 font-display text-xl md:text-2xl font-semibold tracking-[-0.02em] transition-colors',
                                    active === i ? 'border-text-primary text-text-primary' : 'border-transparent text-text-muted hover:text-text-secondary'
                                )}
                            >
                                {group.label}
                                <span className="font-mono text-[11px] font-medium tracking-[0.1em] text-text-muted">{group.items.length}</span>
                            </button>
                        ))}
                    </div>
                </FadeIn>

                {groups.map((group, i) => (
                    <div
                        key={group.id}
                        id={`features-panel-${group.id}`}
                        role="tabpanel"
                        aria-labelledby={`features-tab-${group.id}`}
                        hidden={active !== i}
                        className={cn('grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-10 md:pt-14', active !== i && 'hidden')}
                    >
                        <div className="lg:col-span-7">
                            <p className="font-display text-2xl md:text-[1.75rem] font-semibold tracking-[-0.02em] leading-tight text-text-primary mb-8 max-w-md">
                                {group.lead}
                            </p>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-7">
                                {group.items.map(item => (
                                    <li key={item.title}>
                                        <h3 className="font-sans text-base font-semibold text-text-primary mb-1.5">{item.title}</h3>
                                        <p className="text-sm text-text-secondary leading-relaxed">{item.description}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <figure className={cn('lg:col-span-5 justify-self-center w-full', group.screen.desktop ? 'max-w-2xl lg:self-center' : 'max-w-[270px]')}>
                            <div
                                className={cn(
                                    'bg-[#1a1716] border border-border-subtle shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)]',
                                    group.screen.desktop ? 'rounded-2xl p-1.5' : 'rounded-[36px] p-[7px]'
                                )}
                            >
                                <img
                                    src={import.meta.env.BASE_URL + group.screen.src}
                                    alt={group.screen.alt}
                                    width={group.screen.width}
                                    height={group.screen.height}
                                    loading="lazy"
                                    className={cn('block w-full h-auto', group.screen.desktop ? 'rounded-xl' : 'rounded-[29px]')}
                                />
                            </div>
                            <figcaption className="kicker mt-4 text-center">{group.screen.caption}</figcaption>
                        </figure>
                    </div>
                ))}

                <p className="mt-14 md:mt-16 pt-6 border-t border-border-subtle text-sm text-text-secondary">
                    Recommendations have their own section{' '}
                    <a href="#neuro-engine" className="font-semibold text-text-primary underline underline-offset-4 decoration-text-muted hover:decoration-text-primary">below</a>
                    , with more details in the <a href="https://github.com/Advancefeescam/Flow-Web" className="font-semibold underline underline-offset-4">project repository</a>.
                </p>
            </div>
        </Section>
    )
}

export default Features
