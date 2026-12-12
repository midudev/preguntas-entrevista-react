type Question = { question: string; correct: string; others: string[] }

function shuffle(items: string[]) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[items[i], items[j]] = [items[j], items[i]]
  }
  return items
}

export function initQuiz(root: HTMLElement) {
  const questions: Question[] = JSON.parse(root.dataset.quiz!)
  const total = questions.length
  const get = <T extends HTMLElement = HTMLElement>(selector: string) =>
    root.querySelector<T>(selector)!
  const game = get('[data-game]')
  const result = get('[data-result]')
  const progress = get('[role="progressbar"]')
  const heading = get('#quiz-question')
  const group = get('[role="radiogroup"]')
  const optionTemplate = get<HTMLTemplateElement>('[data-option]')
  const feedback = get('#quiz-feedback')
  const prev = get<HTMLButtonElement>('[data-prev]')
  const next = get('[data-next]')
  const finish = get('[data-finish]')
  let options: string[][]
  let answers: string[]
  let current = 0

  function updateProgress() {
    progress.setAttribute('aria-valuenow', String(current + 1))
    Array.from(progress.children).forEach((bar, i) => {
      const color = answers[i]
        ? 'w-6 bg-blue-500 dark:bg-blue-400'
        : i === current
          ? 'w-6 bg-blue-300 dark:bg-blue-600'
          : 'w-1.5 bg-[var(--hairline-strong)]'
      bar.className = 'h-1.5 rounded-full transition-all duration-300 ' + color
    })
    get('[data-count]').textContent = `${current + 1} / ${total}`
  }

  function showQuestion(index: number, focus = true) {
    current = index
    const { question, correct } = questions[index]
    const answer = answers[index]
    const last = index === total - 1
    game.hidden = false
    result.hidden = true
    heading.textContent = question
    prev.disabled = index === 0
    updateProgress()

    const buttons = options[index].map((text, i) => {
      const button = optionTemplate.content.firstElementChild!.cloneNode(
        true
      ) as HTMLButtonElement
      const badge = button.firstElementChild!
      const letter = String.fromCharCode(65 + i)
      button.querySelector('[data-letter]')!.textContent = `Opción ${letter}: `
      button.querySelector('[data-text]')!.textContent = text
      button.tabIndex = !answer && i === 0 ? 0 : -1
      button.disabled = !!answer
      button.setAttribute('aria-checked', String(answer === text))
      if (answer) button.setAttribute('aria-describedby', feedback.id)
      if (answer && text === correct) {
        button.className +=
          ' border-emerald-400 bg-emerald-50 ring-1 ring-emerald-400/50 dark:border-emerald-500/70 dark:bg-emerald-500/10 dark:ring-emerald-500/30'
        badge.className += ' bg-emerald-600 text-white border-emerald-600'
        badge.textContent = '✓'
      } else if (answer === text) {
        button.className +=
          ' border-red-400 bg-red-50 ring-1 ring-red-400/50 dark:border-red-500/70 dark:bg-red-500/10 dark:ring-red-500/30'
        badge.className += ' bg-red-600 text-white border-red-600'
        badge.textContent = '✕'
      } else {
        button.className +=
          ' border-[var(--hairline)] hover:border-[var(--hairline-strong)] hover:bg-[var(--surface)]'
        badge.className +=
          ' bg-[var(--surface)] text-[var(--muted)] border-[var(--hairline)]'
        badge.textContent = letter
      }
      button.onclick = () => {
        if (answers[index]) return
        answers[index] = text
        showQuestion(index, false)
        ;(last ? finish : next).focus()
      }
      return button
    })
    group.replaceChildren(...buttons)
    feedback.hidden = !answer
    feedback.textContent = !answer
      ? ''
      : answer === correct
        ? 'Respuesta correcta'
        : `Respuesta incorrecta. La correcta es: ${correct}`
    next.hidden = !answer || last
    finish.hidden = !answer || !last
    next.parentElement!.hidden = !answer
    if (focus) heading.focus()
  }

  group.addEventListener('keydown', event => {
    const button = event.target as HTMLButtonElement
    const buttons = Array.from(group.querySelectorAll('button'))
    const i = buttons.indexOf(button)
    const n = buttons.length
    if (i < 0 || button.disabled) return
    const targets: Record<string, number> = {
      ArrowRight: (i + 1) % n,
      ArrowDown: (i + 1) % n,
      ArrowLeft: (i + n - 1) % n,
      ArrowUp: (i + n - 1) % n,
      Home: 0,
      End: n - 1,
    }
    const target = buttons[targets[event.key]]
    if (!target) return
    event.preventDefault()
    button.tabIndex = -1
    target.tabIndex = 0
    target.focus()
  })

  function showResult() {
    game.hidden = true
    result.hidden = false
    const score = questions.filter((q, i) => answers[i] === q.correct).length
    const percent = Math.round((score * 100) / total)
    const rank = percent === 100 ? 0 : percent >= 70 ? 1 : 2
    result
      .querySelector('circle[stroke-dasharray]')!
      .setAttribute('stroke-dashoffset', String(100 - percent))
    result.querySelectorAll('[data-badge] > svg').forEach((icon, i) => {
      icon.classList.toggle('hidden', i !== rank)
    })
    get('[data-percent]').textContent = `${percent}%`
    get('#quiz-score').textContent = `${score} de ${total} respuestas correctas`
    const message = get('[data-message]')
    message.textContent = ['¡Perfecto!', '¡Buen trabajo!', 'Sigue practicando'][
      rank
    ]
    const template = get<HTMLTemplateElement>('[data-summary]')
    get('details ul').replaceChildren(
      ...questions.map(({ question, correct }, i) => {
        const item = template.content.firstElementChild!.cloneNode(
          true
        ) as HTMLElement
        item.querySelector('p')!.textContent = `${i + 1}. ${question}`
        const wrong = item.querySelector('[data-wrong]')!
        wrong.parentElement!.hidden = answers[i] === correct
        wrong.textContent = answers[i]
        item.querySelector('[data-correct]')!.textContent = correct
        return item
      })
    )
    message.focus()
  }

  function restart(focus = true) {
    answers = []
    options = questions.map(({ correct, others }) =>
      shuffle([correct, ...shuffle([...others]).slice(0, 4)])
    )
    get<HTMLDetailsElement>('details').open = false
    showQuestion(0, focus)
  }

  prev.onclick = () => showQuestion(current - 1)
  next.onclick = () => showQuestion(current + 1)
  finish.onclick = showResult
  root.querySelectorAll<HTMLElement>('[data-restart]').forEach(button => {
    button.onclick = () => restart()
  })
  restart(false)
  root.hidden = false
}
