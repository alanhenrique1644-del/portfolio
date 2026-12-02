# Galeria e páginas dos projetos

A home apresenta somente MusicArt, PrevisãoTempo e Catalogando Santidades, nessa ordem. O link Ver todos abre `/projects`, com os sete projetos web cadastrados. Cada card leva a `/projects/[slug]`; a página de detalhes retorna à galeria, e a galeria retorna à seção da home.

## Conteúdo

`src/lib/projects.js` centraliza os projetos, descrições, ferramentas, imagens e links. `FEATURED_PROJECTS` controla a seleção da home. Para adicionar um projeto, crie seu objeto em `PROJECTS` e coloque suas capturas em `public/project-media/<slug>/`. O título fica sobre uma faixa escura opaca abaixo da imagem; uma logo só aparece quando existe no projeto original.

As capturas dos três destaques foram feitas a partir das versões mais recentes disponibilizadas de MusicArt, PrevisãoTempo e Catalogando Santidades. Fluxora utiliza a captura do seu repositório; ManutControl, Turno e Portfólio utilizam capturas de suas interfaces. Turno aparece sem conexão com o backend na imagem, estado indicado na descrição. Projetos sem implementação web ou repositórios vazios não entraram na galeria.

## Barra de linguagens

A barra representa proporções do tamanho dos arquivos de código, agrupando JS e JSX como JavaScript. Não representa tempo investido nem percentuais de uso de frameworks. Os destaques usam o código das versões capturadas; os demais usam os arquivos disponíveis nos repositórios. Os valores são um retrato do código consultado em 02/12/2026, não uma chamada em tempo real à API do GitHub. Atualize `languages` quando alterar substancialmente o código. Os frameworks e as bibliotecas ficam na lista Ferramentas.

## Efeitos

A galeria usa LineSpiral com os parâmetros solicitados e a borda usa SpecularButton adaptado para links. Os componentes originais WebGL2 foram preservados. Quando WebGL2 não está disponível, há uma alternativa de espiral em Canvas 2D e borda em CSS. Ambas respeitam a preferência de reduzir movimento. Os fundos pausam o desenho quando a página não está visível; as alternativas não buscam substituir a fidelidade do shader em dispositivos compatíveis.

As páginas individuais mantêm NeonGlyphs. Os links externos de sites só aparecem quando `siteUrl` estiver configurado; o código dos projetos possui o link do repositório.

## Executar

`npm install` e `npm run dev`. `npm run build` verifica a geração das rotas. `previa.html` contém a home e as rotas em um arquivo que abre diretamente no navegador, sem instalar dependências.
