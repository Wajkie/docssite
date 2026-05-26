import { useState } from 'react';
import rawData from '#docs';
import type { DocsData, ContentBlock, Tool, Page, PageGroup } from './types/docs';
import { useActiveSection } from './hooks/useActiveSection';
import Nav from './components/Nav';
import SectionWrapper from './components/SectionWrapper';
import CopyButton from './components/CopyButton';

const data = rawData as unknown as DocsData;
const { meta, tools, audiences } = data;
const toolMap = Object.fromEntries(tools.map((t) => [t.id, t]));

function Block({ block }: { block: ContentBlock }): React.ReactElement | null {
  if (block.type === 'text') {
    return <p className="prose">{block.content}</p>;
  }
  if (block.type === 'code') {
    return (
      <div className="code-block">
        <div className="code-header">
          <CopyButton text={block.content} />
        </div>
        <pre><code>{block.content}</code></pre>
      </div>
    );
  }
  return null;
}

function BlockGroup({ group }: { group: PageGroup }): React.ReactElement {
  return (
    <div className="block-group">
      {group.title && <h4 className="block-group-title">{group.title}</h4>}
      {group.blocks.map((block, i) => <Block key={i} block={block} />)}
    </div>
  );
}

function ToolCard({ tool }: { tool: Tool }): React.ReactElement {
  return (
    <div className="tool-card">
      <div className="tool-card-header">
        <code className="tool-name">{tool.name}</code>
        {tool.requiresWrites && (
          <span className="badge badge--write">requires writes</span>
        )}
      </div>
      <p className="tool-summary">{tool.summary}</p>
      <p className="tool-description">{tool.description}</p>
      {tool.inputs.length > 0 && (
        <table className="input-table">
          <thead>
            <tr><th>Input</th><th>Type</th><th>Required</th><th>Description</th></tr>
          </thead>
          <tbody>
            {tool.inputs.map((inp) => (
              <tr key={inp.name}>
                <td><code>{inp.name}</code></td>
                <td><code>{inp.type}</code></td>
                <td>{inp.required ? '✓' : '—'}</td>
                <td>{inp.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {tool.returns && (
        <p className="tool-returns">
          <strong>Returns:</strong> {tool.returns.description}
        </p>
      )}
    </div>
  );
}

function PageBlock({ page }: { page: Page }): React.ReactElement {
  return (
    <div className="page-block">
      <h3 className="page-title">{page.title}</h3>
      {page.groups?.map((group, i) => (
        <BlockGroup key={i} group={group} />
      ))}
      {page.toolIds && page.toolIds.length > 0 && (
        <div className="tool-cards">
          {page.toolIds.map((id) => {
            const tool = toolMap[id];
            return tool ? <ToolCard key={id} tool={tool} /> : null;
          })}
        </div>
      )}
    </div>
  );
}

function App(): React.ReactElement {
  const [audienceId, setAudienceId] = useState<string>(audiences[0]?.id ?? '');
  const activeAudience = audiences.find((a) => a.id === audienceId) ?? audiences[0];
  const sectionIds = activeAudience.sections.map((s) => s.id);
  const activeId = useActiveSection(sectionIds);
  const navItems = activeAudience.sections.map((s) => ({ key: s.id, title: s.title }));

  return (
    <div className="layout">
      <Nav
        brand={meta.title}
        items={navItems}
        activeId={activeId}
        audienceId={audienceId}
        audiences={audiences.map((a) => ({ id: a.id, label: a.label }))}
        onAudienceChange={setAudienceId}
      />
      <main className="main-content">
        <header className="site-header">
          <h1 className="site-title">{meta.title}</h1>
          <p className="site-description">{meta.description}</p>
          <div className="stack-chips">
            <span className="stack-chip">
              <span className="stack-chip-key">version:</span> {meta.version}
            </span>
            <span className="stack-chip">
              <span className="stack-chip-key">repo:</span>{' '}
              <a href={meta.repo} target="_blank" rel="noreferrer">{meta.repo}</a>
            </span>
          </div>
        </header>

        {activeAudience.sections.map((section, index) => (
          <SectionWrapper key={section.id} id={section.id} title={section.title} index={index}>
            {section.pages?.map((page) => (
              <PageBlock key={page.id} page={page} />
            ))}
          </SectionWrapper>
        ))}

        <footer className="site-footer">
          {meta.title} — Documentation
        </footer>
      </main>
    </div>
  );
}

export default App;
