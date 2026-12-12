import {
  IconCheck,
  IconX,
  IconArrowLeft,
  IconArrowRight,
  IconRefresh,
  IconTrophy,
  IconChevronDown,
  IconFlame,
  IconMoodSad,
} from '@tabler/icons-react'

type Question = {
  question: string
  alternatives: { text: string; is_correct: boolean }[]
}

const quizzes = import.meta.glob<Question[]>('../../public/quiz/qa/*.json', {
  import: 'default',
  eager: true,
})

const navButton =
  'inline-flex min-h-9 items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium text-[var(--muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--fg)] disabled:opacity-30 disabled:hover:bg-transparent'

// Render the controls and icons once at build time. Only the small controller
// in lib/quiz.ts runs in the browser, with no hydration or extra JSON request.
export function Quiz({ slug }: { slug: string }) {
  const questions = quizzes[`../../public/quiz/qa/${slug}.json`]
  if (!questions?.length) {
    return <p>No se encontró un quiz para este contenido todavía.</p>
  }

  const data = questions.map(({ question, alternatives }) => ({
    question,
    correct: alternatives.find(a => a.is_correct)!.text,
    others: alternatives.filter(a => !a.is_correct).map(a => a.text),
  }))

  return (
    <div data-quiz={JSON.stringify(data)} hidden>
      <div
        data-game
        className='space-y-6'
        role='group'
        aria-labelledby='quiz-question'
      >
        <div className='flex items-center gap-3'>
          <div
            className='flex gap-1'
            role='progressbar'
            aria-label='Pregunta'
            aria-valuemin={1}
            aria-valuemax={data.length}
          >
            {data.map((_, i) => (
              <span key={i} aria-hidden='true' />
            ))}
          </div>
          <span
            data-count
            className='ml-auto font-mono text-xs tabular-nums text-[var(--muted)]'
          />
        </div>

        <h3
          id='quiz-question'
          tabIndex={-1}
          className='scroll-mt-32 text-xl font-semibold leading-snug text-[var(--fg)] outline-none md:text-2xl'
        />
        <div
          role='radiogroup'
          aria-labelledby='quiz-question'
          className='space-y-2.5'
        />
        <template data-option=''>
          <button
            type='button'
            role='radio'
            aria-checked='false'
            className='flex min-h-12 w-full items-center gap-3.5 rounded-md border px-4 py-3.5 text-left text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 disabled:cursor-default md:text-base'
          >
            <span
              aria-hidden='true'
              className='inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border text-xs font-bold'
            />
            <span className='flex-1 text-[var(--fg)]'>
              <span className='sr-only' data-letter />
              <span data-text />
            </span>
          </button>
        </template>

        <p
          id='quiz-feedback'
          className='rounded-md border border-[var(--hairline)] bg-[var(--surface)] px-3 py-2 text-sm font-medium text-[var(--fg)]'
          role='status'
        />
        <div className='flex justify-end'>
          <button
            data-next
            type='button'
            className='home-intro-btn home-intro-btn-primary'
          >
            Siguiente <IconArrowRight size={16} aria-hidden='true' />
          </button>
          <button
            data-finish
            type='button'
            className='home-intro-btn home-intro-btn-primary'
          >
            <IconTrophy size={16} aria-hidden='true' /> Ver resultado
          </button>
        </div>
        <div className='flex items-center justify-between border-t border-[var(--hairline)] pt-4'>
          <button data-prev type='button' className={navButton}>
            <IconArrowLeft size={14} aria-hidden='true' /> Anterior
          </button>
          <button data-restart type='button' className={navButton}>
            <IconRefresh size={14} aria-hidden='true' /> Reiniciar
          </button>
        </div>
      </div>

      <div
        data-result
        className='space-y-8 animate-fade-in'
        role='region'
        aria-label='Resultado del quiz'
      >
        <div className='flex flex-col items-center gap-4 pt-4'>
          <div className='relative'>
            <svg viewBox='0 0 120 120' className='h-36 w-36' aria-hidden='true'>
              <circle
                cx='60'
                cy='60'
                r='52'
                className='fill-none stroke-[var(--surface)]'
                strokeWidth='8'
              />
              <circle
                cx='60'
                cy='60'
                r='52'
                className='fill-none stroke-blue-500 dark:stroke-blue-400'
                strokeWidth='8'
                strokeLinecap='round'
                pathLength='100'
                strokeDasharray='100'
                transform='rotate(-90 60 60)'
              />
            </svg>
            <div data-badge className='absolute inset-0 flex flex-col items-center justify-center'>
              <IconTrophy
                size={28}
                className='text-amber-500'
                aria-hidden='true'
              />
              <IconFlame
                size={28}
                className='text-orange-500'
                aria-hidden='true'
              />
              <IconMoodSad
                size={28}
                className='text-[var(--muted)]'
                aria-hidden='true'
              />
              <span
                data-percent
                className='mt-1 text-2xl font-semibold text-[var(--fg)]'
              />
            </div>
          </div>
          <div className='text-center'>
            <h3
              data-message
              tabIndex={-1}
              className='scroll-mt-80 text-lg font-semibold text-[var(--fg)]'
              aria-describedby='quiz-score'
            />
            <p id='quiz-score' className='mt-1 text-sm text-[var(--muted)]' />
          </div>
        </div>
        <div className='flex justify-center'>
          <button
            data-restart
            type='button'
            className='home-intro-btn home-intro-btn-primary'
          >
            <IconRefresh size={16} aria-hidden='true' /> Reintentar
          </button>
        </div>
        <details className='group overflow-hidden rounded-md border border-[var(--hairline)]'>
          <summary className='flex cursor-pointer items-center gap-2 px-4 py-3 text-sm font-medium text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--fg)]'>
            <IconChevronDown
              size={16}
              className='transition-transform group-open:rotate-180'
              aria-hidden='true'
            />
            Ver resumen de respuestas
          </summary>
          <ul className='divide-y divide-[var(--hairline-soft)] border-t border-[var(--hairline)]' />
        </details>
        <template data-summary=''>
          <li className='px-4 py-3 text-sm'>
            <p className='font-medium text-[var(--fg)]' />
            <div className='mt-1.5 flex items-start gap-1.5 text-red-700 dark:text-red-400'>
              <IconX size={14} className='mt-0.5 shrink-0' aria-hidden='true' />
              <span className='sr-only'>Tu respuesta: </span>
              <span data-wrong />
            </div>
            <div className='mt-1 flex items-start gap-1.5 text-emerald-700 dark:text-emerald-400'>
              <IconCheck
                size={14}
                className='mt-0.5 shrink-0'
                aria-hidden='true'
              />
              <span className='sr-only'>Respuesta correcta: </span>
              <span data-correct />
            </div>
          </li>
        </template>
      </div>
    </div>
  )
}
