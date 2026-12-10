import { ThemeProvider } from './lib/Theme'
import { SmoothScroll } from './lib/SmoothScroll'
import Layout from './components/Layout'

export default function App() {
  return (
    <ThemeProvider>
      <SmoothScroll>
        <Layout />
      </SmoothScroll>
    </ThemeProvider>
  )
}
