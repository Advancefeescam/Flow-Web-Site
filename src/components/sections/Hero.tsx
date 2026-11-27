import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Github } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const ease = [0.16, 1, 0.3, 1] as const


export function Hero() {
    const reduceMotion = useReducedMotion()


    return (
        <section
            id="hero"
            className="relative min-h-[720px] flex flex-col overflow-hidden bg-bg-primary border-b border-border-subtle"
        >
            <div className="absolute inset-0 hero-glow pointer-events-none" aria-hidden="true" />

            <div className="relative z-10 flex flex-col items-center text-center px-4 md:px-8 pt-28 md:pt-40">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.7, ease }}
                    className="text-[clamp(2.75rem,6vw,4.75rem)] font-semibold tracking-[-0.035em] leading-[0.98] text-text-primary mb-6"
                >
                    Flow, in your browser.
                    <br />
                    <span className="whitespace-nowrap font-serif italic font-normal tracking-[-0.01em] text-text-muted">On your terms.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.18, duration: 0.7, ease }}
                    className="text-base md:text-lg text-text-secondary max-w-xl mb-8 leading-relaxed"
                >
                    An open-source, self-hosted YouTube and YouTube Music client with the original Flow experience and recommendations on your own server.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.26, duration: 0.7, ease }}
                    className="flex flex-wrap items-center justify-center gap-3"
                >
                    <Button href="#get-flow-web" variant="primary" size="md" icon={<ArrowRight className="w-4 h-4" />}>
                        Get Flow Web
                    </Button>
                    <Button href="https://github.com/Advancefeescam/Flow-Web" variant="outline" size="md" icon={<Github className="w-4 h-4" />}>
                        Source code
                    </Button>
                </motion.div>

                <p className="kicker mt-6">Open source · Self-hosted · Unofficial port</p>
            </div>

            <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 20, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.45, duration: 0.9, ease }}
                className="relative z-10 flex-1 flex justify-center items-start gap-7 mt-12 md:mt-14 px-4"
            >
                <figure className="w-full max-w-5xl mx-auto">
                    <div className="rounded-t-2xl bg-[#1a1716] border border-border-subtle shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] p-2 pb-0">
                        <div className="flex items-center gap-1.5 px-3 py-2"><span className="w-2 h-2 rounded-full bg-white/25"/><span className="w-2 h-2 rounded-full bg-white/25"/><span className="w-2 h-2 rounded-full bg-white/25"/><span className="text-xs text-white/60 ml-3">Flow · interface reference</span></div>
                        <img src={import.meta.env.BASE_URL + 'screenshots/desktop/Home.webp'} alt="Original Flow Desktop home feed, reference for the web port" className="block rounded-t-lg w-full h-auto" width={1915} height={1020}/>
                    </div>
                    <figcaption className="kicker text-center py-4">Original Flow Desktop interface · web screenshots coming later</figcaption>
                </figure>
            </motion.div>
        </section>
    )
}

export default Hero
