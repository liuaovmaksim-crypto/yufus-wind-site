import { useEffect, useState } from 'react'
import './App.css'

const pages = [
  {
    id: 'home',
    name: 'Главная',
    jp: '風',
    titleTop: 'Клинок',
    titleBottom: 'рассекающий ветер',
    sub: 'Главная платформа YUFUS RP',
  },

  {
    id: 'rank',
    name: 'Система повышения',
    jp: '階',
    titleTop: 'Путь',
    titleBottom: 'рангов',
    sub: 'Развитие бойца через испытания',
  },

  {
    id: 'scars',
    name: 'Система шрамов',
    jp: '傷',
    titleTop: 'Следы',
    titleBottom: 'битвы',
    sub: 'Шрамы как часть истории персонажа',
  },

  {
    id: 'dress',
    name: 'Дресс-код',
    jp: '装',
    titleTop: 'Форма',
    titleBottom: 'клинка',
    sub: 'Внешний вид и стиль организации',
  },

  {
    id: 'hierarchy',
    name: 'Иерархия',
    jp: '柱',
    titleTop: 'Структура',
    titleBottom: 'корпуса',
    sub: 'Кто кому подчиняется',
  },

  {
    id: 'events',
    name: 'Расписание',
    jp: '時',
    titleTop: 'Время',
    titleBottom: 'охоты',
    sub: 'Ивенты и собрания',
  },

  {
    id: 'katas',
    name: 'Каты',
    jp: '型',
    titleTop: 'Формы',
    titleBottom: 'дыхания',
    sub: 'Техники дыхания ветра',
  },
]

function playBladeSound() {
  const audioContext = new AudioContext()

  const duration = 0.28

  const buffer = audioContext.createBuffer(
    1,
    audioContext.sampleRate * duration,
    audioContext.sampleRate
  )

  const data = buffer.getChannelData(0)

  for (let i = 0; i < data.length; i++) {
    const t = i / data.length
    const fade = Math.pow(1 - t, 3)

    data[i] = (Math.random() * 2 - 1) * fade
  }

  const source = audioContext.createBufferSource()
  source.buffer = buffer

  const filter = audioContext.createBiquadFilter()

  filter.type = 'bandpass'
  filter.frequency.setValueAtTime(1800, audioContext.currentTime)

  filter.frequency.exponentialRampToValueAtTime(
    420,
    audioContext.currentTime + duration
  )

  const gain = audioContext.createGain()

  gain.gain.setValueAtTime(0.045, audioContext.currentTime)

  gain.gain.exponentialRampToValueAtTime(
    0.001,
    audioContext.currentTime + duration
  )

  source.connect(filter)
  filter.connect(gain)
  gain.connect(audioContext.destination)

  source.start()
  source.stop(audioContext.currentTime + duration)
}

export default function App() {
  const [active, setActive] = useState(pages[0])

  const [transition, setTransition] = useState(false)

  const [hideNav, setHideNav] = useState(false)

  const [lastScroll, setLastScroll] = useState(0)

  useEffect(() => {
    function handleScroll() {
      const currentScroll = window.scrollY

      if (currentScroll > lastScroll && currentScroll > 80) {
        setHideNav(true)
      } else {
        setHideNav(false)
      }

      setLastScroll(currentScroll)
    }

    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScroll])

  function changePage(page, event) {
    const button = event.currentTarget

    button.classList.remove('cut-button')

    void button.offsetWidth

    button.classList.add('cut-button')

    playBladeSound()

    setTransition(true)

    setTimeout(() => {
      setActive(page)

      setTransition(false)

      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
    }, 180)
  }

  return (
    <div className={`yufus page-${active.id}`}>
      <video
        key={active.id === 'home' ? 'main-video' : 'sub-video'}
        className={
          active.id === 'home'
            ? 'background-video main-video'
            : 'background-video sub-video'
        }
        autoPlay
        muted
        loop
        playsInline
      >
        <source
          src={
            active.id === 'home'
              ? '/videos/главный фон.mp4'
              : '/videos/доп фон.mp4'
          }
          type="video/mp4"
        />
      </video>

      <div className="video-darken" />

      <div className="storm-grid" />

      <div className="wind-layer">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="fog fog-left" />
      <div className="fog fog-right" />

      <div className="kanji-bg">{active.jp}</div>

      <header className={hideNav ? 'top-nav nav-hidden' : 'top-nav'}>
        <div className="brand">
          <b>YUFUS</b>

          <small>BREATH OF WIND • 風の呼吸</small>
        </div>

        <nav>
          {pages.map((page) => (
            <button
              key={page.id}
              onClick={(event) => changePage(page, event)}
              className={active.id === page.id ? 'active nav-cut' : 'nav-cut'}
            >
              <span>{page.name}</span>
            </button>
          ))}
        </nav>
      </header>

      <main
        key={active.id}
        className={transition ? 'layout fade-out' : 'layout fade-in'}
      >
        <section className="hero-panel panel-slide-left">
          <div className="panel-border top-left" />

          <div className="panel-border bottom-right" />

          <p className="section-tag">{active.sub}</p>

          <h1>
            {active.titleTop}

            <br />

            <span>{active.titleBottom}</span>
          </h1>

          <p className="desc">
            Здесь позже будет твоя информация для раздела «{active.name}».
          </p>

          <div className="hero-note">
            <b>{active.jp}</b>

            <p>
              Система уже готова под добавление карточек, правил, таблиц,
              иерархии и любых RP блоков.
            </p>
          </div>
        </section>

        <section className="content-panel">
          <div className="blade-card big panel-slide-right">
            <span>01</span>

            <h2>{active.name}</h2>

            <p>
              Главный блок страницы. Сюда позже добавим основную информацию.
            </p>
          </div>

          <div className="blade-card panel-slide-bottom delay-1">
            <span>02</span>

            <h2>Правила</h2>

            <p>Блок под ограничения, требования и RP пояснения.</p>
          </div>

          <div className="blade-card panel-slide-bottom delay-2">
            <span>03</span>

            <h2>Дополнительно</h2>

            <p>Тут можно сделать заметки и специальные условия.</p>
          </div>
        </section>
      </main>
    </div>
  )
}