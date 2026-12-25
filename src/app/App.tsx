import { About } from '../pages/About'
import { Check } from '../pages/Check'
import { Help } from '../pages/Help'
import { Home } from '../pages/Home'
import { ReadingSettingsPage } from '../pages/ReadingSettingsPage'
import { Result } from '../pages/Result'
import { ReadingRuler } from '../settings/ReadingRuler'
import { Layout } from './Layout'
import { usePage } from './router'

const screens = {
  home: Home,
  check: Check,
  result: Result,
  settings: ReadingSettingsPage,
  help: Help,
  about: About,
}

export function App() {
  const page = usePage()
  const Screen = screens[page]
  return (
    <>
      <Layout page={page}>
        <Screen key={page} />
      </Layout>
      <ReadingRuler />
    </>
  )
}
