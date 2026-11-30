# Portal FUNSAÚDE

> **Acesse o portal:** [Portal FUNSAÚDE](https://luanfsp.github.io/links-funsaude/)

Central de acesso aos sistemas, serviços, publicações oficiais e contatos úteis da FUNSAÚDE.

## Sobre o projeto

O Portal FUNSAÚDE reúne em uma única página os principais atalhos utilizados no dia a dia institucional. O projeto é estático, desenvolvido com HTML, CSS e JavaScript, e pode ser hospedado gratuitamente pelo GitHub Pages.

## Changelog

As versões estão listadas da mais recente para a mais antiga. Os horários correspondem ao commit associado a cada versão, convertidos para o horário local de Campo Grande/MS (UTC−4).

### [3.2.6] - 2026-11-30 às 15:10 ([commit](https://github.com/luanfsp/links-funsaude/commit/e2925e33f1eb19f5e849ddc4f3613622bb35eb42))

- Substituídos os favicons dos atalhos por ícones vetoriais Font Awesome.
- Definido um ícone específico para cada serviço: documentos, calculadora, exames, prefeitura, câmara, diário oficial e telefone.
- Mantida a estrutura dos atalhos, os endereços e as funcionalidades existentes.
- Atualizada a versão no rodapé e nos metadados do site.

### [3.2.4] - 2026-11-30 às 14:55 ([commit](https://github.com/luanfsp/links-funsaude/commit/ed692c0a587c8c200c869b5e71f6c2f2e1faedcf))

- Suavizados os títulos de seção, como “Acesso rápido”, “Sistemas” e “Institucional”, usando Inter em peso 500.
- Ajustados os nomes dos serviços, como “FlowDocs”, para manter a mesma hierarquia visual sem o excesso de espessura.
- Mantida a fonte Gasoek One exclusivamente no nome FUNSAUDE.
- Atualizada a versão no rodapé e nos metadados do site.

### [3.2.3] - 2026-11-30 às 14:47 ([commit](https://github.com/luanfsp/links-funsaude/commit/86086473620eaa54c0182c0db7d917274bce4a04))

- Corrigida a tipografia geral do portal: Gasoek One agora é aplicada somente ao nome FUNSAUDE.
- Restaurada a família tipográfica anterior nos títulos das seções, relógio e demais elementos.
- Atualizada a versão no rodapé e nos metadados do site.

### [3.2.2] - 2026-11-30 às 14:37 ([commit](https://github.com/luanfsp/links-funsaude/commit/7aaa438e9f87cac8ddf35b25de2ce7b179b8ef03))

- Simplificado o cabeçalho: removidos o emblema, o subtítulo e os textos introdutórios da lateral.
- Mantido somente o nome `FUNSAUDE`, em caixa alta e com a fonte Gasoek One.
- Ajustado o nome para não utilizar acento, conforme solicitado.

### [3.2.1] - 2026-11-30 às 14:27 ([commit](https://github.com/luanfsp/links-funsaude/commit/474e09b6b1a7f2f0e837b73484ccb6515a3931b0))

- Corrigida a classificação do SCPI9: removida a indicação de acesso restrito à rede interna.
- Restaurado o atalho direto para o SCPI9 usando o endereço informado: `http://172.30.3.33:8087/scpi9/`.
- Atualizada a versão exibida no rodapé e nos metadados do site.

### [3.2.0] - 2026-11-30 (sem commit específico identificado)

- Atualizada a tipografia do nome FUNSAÚDE para Archivo Black, aproximando o peso visual da referência enviada.
- Ampliado o nome FUNSAÚDE no cabeçalho lateral e no cabeçalho móvel.
- Posicionado o emblema oficial ao lado do nome, em arquivo separado para não repetir a marca completa em tamanho reduzido.

### [3.1.0] - 2026-11-30 às 14:06 ([commit](https://github.com/luanfsp/links-funsaude/commit/a7c30703d52cf204360238403de2afa5433acf0b))

- Ajustada a família tipográfica para aproximar o portal da referência visual Alara: GT Walsheim nos títulos, com fallback, e Inter nos textos.
- Adicionado acesso à planilha de ramais na navegação e na área principal.
- Mantido o acesso aos dados de ramais na planilha original, sem copiar os números para o repositório.

### [3.0.0] - 2026-11-30 (sem commit específico identificado)

- Reformulada a interface com inspiração no template Alara.
- Adicionada navegação lateral e organização dos serviços em listas.
- Mantidos pesquisa, favoritos, tema claro/escuro e relógio.
- Adaptado o layout para dispositivos móveis.

### [2.3.1] - 2026-11-27 às 10:30 ([commit](https://github.com/luanfsp/links-funsaude/commit/bbff86338c3124a1cb1dd978b9f1011222d383ec))

- Corrigidas as dimensões do logo para preservar a proporção original.
- Ajustadas as dimensões do logo no cabeçalho e no banner em telas grandes e pequenas.
- Adotado um novo nome de arquivo para evitar problemas com cache do navegador.

### [2.3.0] - 2026-11-27 às 10:02 ([commit](https://github.com/luanfsp/links-funsaude/commit/a36a4f00fd6a44aad77ac5c2af45d3c548fd1a26))

- Ajustado o uso do logo em SVG.
- Adicionados favicons dos sites aos atalhos.
- Mantida a identificação do SCPI9 como serviço interno, sem expor seu endereço IP no portal público.

### [2.2.0] - 2026-11-27 às 09:28 ([commit](https://github.com/luanfsp/links-funsaude/commit/f260fbe5d5506a7eac4e28aa85824d050afcc305))

- Iniciada a migração do logo para SVG.
- Organizados os arquivos de identidade visual do portal.

### [2.1.0] - 2026-11-27 às 08:28 ([commit](https://github.com/luanfsp/links-funsaude/commit/635f1d2d90e76ba7a273c9aa745bd3a4da23cba1))

- Reduzida a altura do banner inicial.
- Corrigida a apresentação do logo no cabeçalho e no banner.
- Incluída a identificação da versão no rodapé.

### [2.0.0] - 2026-11-30 (sem commit específico identificado)

- Adicionados relógio e data.
- Implementados tema claro e escuro, com preferência salva no navegador.
- Adicionados favoritos por serviço.
- Aprimorados filtros por categoria, pesquisa e layout responsivo.
- Separado o acesso interno do SCPI9 para não divulgar seu endereço IP no portal público.

### [1.0.0] - 2026-11-27 às 07:48 ([commit inicial](https://github.com/luanfsp/links-funsaude/commit/8b2976f2d44c598c6e94c5a06f1c864708fd170f))

- Criada a primeira versão do portal de links úteis.
- Adicionados os primeiros serviços: FlowDocs, SCPI9, Portal de Exames, Prefeitura, Câmara Municipal e Diário Oficial de MS.
- Implementada a publicação estática pelo GitHub Pages.
