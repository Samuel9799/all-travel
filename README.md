# All Travel Generator

**Planeje. Organize. Viaje.** Um gerador de roteiros em HTML autocontido, responsivo e editável, inspirado no All Travel original.

## Experimente e contribua

[Abrir All Travel](https://samuel9799.github.io/all-travel/) · [Sugerir melhoria ou reportar bug](https://github.com/Samuel9799/all-travel/issues/new).

O GitHub Issues é público. Não envie dados pessoais, senhas ou informações privadas de viagem. Acompanhe e comente ideias existentes antes de criar uma nova.

## 0.2.1
- O encerramento sugerido acompanha a data de volta; prazos personalizados são preservados e não podem anteceder o fim do dia de retorno.
- Exemplos de agenda não editados acompanham as novas datas; agendas personalizadas são preservadas.

## Português
Abra `index.html` em um navegador moderno, escolha um exemplo fictício (casal, família ou amigos), personalize destino, datas, agenda, hospedagem, compras, alimentação e malas. Baixe o HTML da viagem e abra-o. O arquivo é funcional sem servidor e sem internet, exceto mapas e previsão horária opcional. O armazenamento local depende do navegador; o mesmo arquivo em outro dispositivo **não** sincroniza marcações. Não coloque dados privados em arquivos a compartilhar. Exporte/importa JSON para editar os dados de planejamento novamente.
 
Para compilar: `node build.mjs` (Node 20+; sem dependências). Para testar o código: `npm test`. Os exemplos são fictícios, e o projeto não contém informações da viagem original. Na configuração de participantes, é possível selecionar limite de 1 a 30 nomes e encerramento automático. No HTML local, a tela fica branca e as marcações são removidas deste navegador quando o prazo passa; arquivos e cópias não podem ser apagados automaticamente. Senha e sincronização exigem servidor próprio; a demonstração GitHub Pages não tem backend.

A previsão usa Open-Meteo, com coordenadas do destino e consulta periódica enquanto aberto. O serviço hospedado gratuito tem termos próprios; confira o limite e licença do serviço antes de distribuição comercial. Não é garantia de segurança na praia e não envia notificações push.

## English
Open `index.html`, choose a fictional trip preset or create your own. Customize dates, destination, lodging, itinerary, packing, meals, shopping, and optionally weather coordinates. Download a standalone HTML trip planner. It is offline-capable, except for external maps and weather. Checkmarks stay on the same browser; there is no cross-device synchronization in local mode. Export/import JSON to edit a plan. Build with `node build.mjs`, no runtime dependencies. For detailed hosting guidance see docs.

## Español
Abre `index.html`, elige un ejemplo ficticio o crea tu propio viaje. Personaliza fechas, destino, alojamiento, agenda, maletas, comidas, compras y coordenadas opcionales del tiempo. Descarga un HTML autónomo. Funciona sin conexión excepto mapas y clima. Las marcas quedan en el navegador: esta modalidad no sincroniza dispositivos. Exporta/importa JSON para editar. Compila con `node build.mjs`.

## Código, marca e direitos
Código-fonte licenciado sob MIT (consulte LICENSE). A identidade All Travel e seu monograma orbital permanecem separados da licença do código; não há autorização implícita para sugerir parceria, patrocínio ou identidade oficial. Não contém fotos externas nem fotos pessoais. A licença MIT cobre o código, não concede direitos sobre a marca. O modo hospedado permanece beta; confirme os serviços e termos antes de uso público.

## Próximas etapas
- Backend colaborativo opcional e isolado por viagem: protótipo implementado e testado localmente; validação no provedor de hospedagem pendente.
- Interface e textos traduzidos, acessibilidade e testes adicionais.
- Integração conversacional/plugin, com publicação sujeita à revisão da plataforma.

### Testes em navegador
Além de `npm test`, instale Playwright como dependência de desenvolvimento (`npm install --no-save playwright`, `npx playwright install chromium`) e execute `node tests/browser.mjs` e `node tests/hosted-browser.mjs`. O primeiro testa o HTML local; o segundo, dois contextos de navegador com serviço em memória. Não usa uma conta real nem dados de viagem reais. Consulte `docs/HOSTING.md` para o modo colaborativo em beta e `plugin/` para o pacote conversacional.
