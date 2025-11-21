import { Toaster } from 'sonner'
import MarkdownEditor from './components/MarkdownEditor'

function App() {
  return (
    <div className="h-screen bg-background">
      <MarkdownEditor />
      <Toaster position="top-right" />
    </div>
  )
}

export default App