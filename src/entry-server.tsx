import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './app/App'

export { course } from './course'
export { learnPath, waitTopic } from './topics'

export function render(url: string) {
  return renderToString(<StaticRouter location={url}><App /></StaticRouter>)
}
