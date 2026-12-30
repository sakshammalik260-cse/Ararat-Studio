import { createRoot } from 'react-dom/client'
import { DocumentSession } from './document/adapter'

const root = createRoot(document.getElementById('root')!)

async function loadReference() {
  const response = await fetch(import.meta.env.BASE_URL + 'workflows/multisource_fusion.yaml')
  if (!response.ok) throw new Error('Could not load multisource_fusion.yaml')
  const session = new DocumentSession(new Uint8Array(await response.arrayBuffer()))
  const { name, services, edges } = session.workflow
  root.render(
    <main>
      <h1>Ararat Studio</h1>
      <p>{name}</p>
      <p>{services.length} services · {edges.length} hyperedges · {session.links.length} connections</p>
    </main>,
  )
}

loadReference().catch(error => root.render(<p role="alert">{String(error)}</p>))
