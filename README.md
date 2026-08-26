# SupportCenter Dashboard

Dashboard interno de indicadores para lideranças de uma equipe de Tecnologia — consolida dados de chamados (ITSM) e telefonia em uma única visão, atualizada automaticamente, pensada para ficar em exibição contínua (TV de sala) e ser acessada por diferentes gestores conforme a operação escala.

> Projeto pessoal, construído do zero como estudo aprofundado de arquitetura full stack (React + Flask), automação de dados sem API disponível, e boas práticas de escalabilidade aplicadas a um MVP real.

![status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
![license](https://img.shields.io/badge/license-MIT-blue)

## 📸 Screenshot

| Desktop - Light Mode                                                                 | Desktop - Light Mode                                                                    |
| ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| <img src="docs/screenshots/light_mode_blur.png" width="450" alt="Versão light mode"> | <img src="docs/screenshots/light_mode_blur_01.png" width="450" alt="Versão light mode"> |

| Desktop - Dark Mode                                                                | Desktop - Dark Mode                                                                   |
| ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| <img src="docs/screenshots/dark_mode_blur.png" width="450" alt="Versão dark mode"> | <img src="docs/screenshots/dark_mode_blur_01.png" width="450" alt="Versão dark mode"> |

| Mobile - Light mode                                                                           | Mobile - Dark mode                                                                            |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| <img src="docs/screenshots/mobile_light_blur.png" width="300" alt="Versão mobile modo claro"> | <img src="docs/screenshots/mobile-dark-blur.png" width="300" alt="Versão mobile modo escuro"> |

## Sobre o projeto

Times de suporte costumam ter os dados espalhados: chamados em uma ferramenta de ITSM, telefonia em outro sistema. Esse projeto nasceu da necessidade real de unificar essas duas fontes num único painel visual, sem depender de planilhas manuais atualizadas à mão.

O desafio técnico central: **o sistema de telefonia não expõe nenhuma API**. A solução foi construir uma automação de navegador (Selenium) que extrai o relatório periodicamente em segundo plano, desacoplada do ciclo de requisição do usuário — para que o dashboard nunca fique lento esperando uma automação de navegador terminar.

## Funcionalidades

- Visão geral consolidada: chamados abertos/fechados/novos, SLA em risco, indicadores de telefonia (recebidas, abandono, TME, TMA)
- Gráficos de categorias, distribuição por operador, absorção N1 e aging de incidentes
- Tema claro/escuro
- Sidebar retrátil, com layout responsivo por dispositivo
- Atualização automática dos dados de telefonia via automação agendada (sem intervenção manual)
- Indicador de última atualização, independente para cada fonte de dado

## Tecnologias

**Frontend** — React 19, TypeScript, Vite, Sass, MUI X Charts / ApexCharts / React Router

**Backend** — Python, Flask, Selenium (automação headless), APScheduler (agendamento em segundo plano)

## Arquitetura e decisões técnicas

Alguns dos problemas reais resolvidos ao longo da construção:

**Fonte de dado sem API.** A automação Selenium roda em modo headless, agendada via APScheduler (`CronTrigger`, restrita a horário comercial) — nunca acionada por uma requisição HTTP. O resultado é salvo em um cache local (JSON); a rota da API só lê esse cache, respondendo instantaneamente independente de quanto tempo a automação leva para rodar.

**Sem over-engineering no cache.** Entre JSON e SQLite para persistir o resultado da automação, a escolha foi JSON — porque o requisito real é guardar só o último valor conhecido, não histórico. Adicionar um banco relacional para esse caso seria complexidade sem necessidade real (princípio YAGNI).

**Grid de 12 colunas para alinhamento consistente entre linhas de cards.** O layout original, em flexbox puro, não garantia que os cortes de uma linha de 2 cards alinhassem com os de uma linha de 3 — cada linha era um contexto de flex independente. A solução foi migrar para CSS Grid com 12 colunas compartilhadas entre todas as linhas, e cada card declarando quantas colunas ocupa.

**Evitando duplicação do agendador em modo debug.** O servidor de desenvolvimento do Flask sobe dois processos (reloader), o que faria o agendador — e a automação Selenium — rodar em dobro. Resolvido checando a variável `WERKZEUG_RUN_MAIN`, garantindo que o agendador só inicialize no processo que de fato atende requisições.

## Como rodar localmente

### Pré-requisitos

- Node.js 18+
- Python 3.10+
- Firefox + geckodriver (para a automação de telefonia)

### Backend

```bash
cd server
python -m venv venv
venv\Scripts\activate          # Windows
pip install -r requirements.txt
```

Crie um `.env` dentro de `server/` com as variáveis:

```
API_ITSM_USER=
API_ITSM_TOKEN=
ALLOWED_ORIGIN=http://localhost:5173
FLASK_DEBUG=true

URL=
USER=
PASSWORD=
SERVICE=
```

```bash
python run.py
```

### Frontend

```bash
cd client
npm install
```

Crie um `.env` dentro de `client/` com as variáveis:

```
VITE_API_URL=
VITE_API_TYPES=
VITE_API_TELEPHONY=
```

```bash
npm run dev
```

## Roadmap

- [ ] Histórico de indicadores de telefonia (tendência ao longo do dia)
- [ ] Autenticação para múltiplos gestores
- [ ] Testes automatizados (backend e frontend)
- [ ] Deploy em máquina dedicada na rede interna

## Autora

Viviane — [GitHub](https://github.com/avivianedev)

## Licença

Distribuído sob a licença MIT. Veja [LICENSE](LICENSE) para mais detalhes.
