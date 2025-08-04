import { useState } from 'react';
import { marked } from 'marked';

function App() {
  const [markdown, setMarkdown] = useState('# Hello Markdown!');

  return (
    <div className="flex h-screen">
      <textarea
        className="w-1/2 p-4 text-lg border-r border-gray-300 focus:outline-none"
        value={markdown}
        onChange={(e) => setMarkdown(e.target.value)}
      />
      <div
        className="w-1/2 p-4 overflow-auto prose prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: marked(markdown, { breaks: true }) }}
      />
    </div>
  );
}

export default App;
