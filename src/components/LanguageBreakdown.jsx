export default function LanguageBreakdown({ languages }) {
  if (!languages?.length) return null;
  return <section className="project-languages" aria-label="Distribuição das linguagens">
    <h2>Linguagens</h2>
    <div className="project-language-bar" role="img" aria-label={languages.map(item => `${item.name}: ${item.percent.toLocaleString('pt-BR')}%`).join(', ')}>{languages.map(item => <span key={item.name} style={{ flexGrow: item.percent, backgroundColor: item.color }} />)}</div>
    <ul>{languages.map(item => <li key={item.name}><span className="project-language-dot" style={{ backgroundColor:item.color }} aria-hidden="true" /><span>{item.name}</span><span className="project-language-value">{item.percent.toLocaleString('pt-BR', {maximumFractionDigits:1})}%</span></li>)}</ul>
  </section>;
}
