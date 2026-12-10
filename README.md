# Escala DP

Site da escala diária dos analistas (manhã e tarde) e do horário de DP em rodízio.
Endereço: <https://pabloh933.github.io/EscalaDP/>

## O que ele faz

- **Dia:** quem está em cada turno, o suporte, quem não está e por quê, a cobertura das áreas e a ordem do DP. Arrastando os nomes, o horário de DP é recalculado e o botão **Copiar** leva o texto pronto.
- **Planilha:** o mês inteiro no formato da planilha de escala, com as semanas uma embaixo da outra. **Copiar para o Excel** leva o mês com as cores e as colunas.
- **Mês:** a grade do mês por pessoa (manhã, tarde, folga, compensação, feriado, férias), separada em suporte, manhã e tarde.
- **Equipe e áreas:** a lista de analistas e suportes, as áreas que precisam de cobertura, os modelos de divisão das áreas e os horários dos turnos.
- **Importar mês:** lê o arquivo `escala_online.xls` do sistema e monta todos os dias do mês.

## Quem pode o quê

- **Sem login:** vê a escala da equipe. Pode mudar a ordem e as voltas do DP para copiar o horário, mas isso fica só no próprio aparelho.
- **Com login:** importa meses, edita a escala e apaga meses para todos. As mudanças aparecem para os outros em até 30 segundos.

Os logins são criados por você no Firebase. O passo a passo da nuvem está no [NUVEM.md](NUVEM.md).

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `app/index.html` | O site inteiro |
| `app/config.js` | Os dados do projeto no Firebase (`apiKey` e `projectId`) |
| `app/sw.js` | Guarda o site no aparelho para abrir rápido e sem internet |
| `app/manifest.webmanifest` e `app/icons/` | Permitem instalar o site como app |
| `app/versao.json` | Diz qual é a versão publicada; o workflow reescreve a cada publicação |
| `firestore.rules` | Cópia das regras do Firestore (as que valem são as publicadas no console do Firebase) |
| `.github/workflows/publicar.yml` | Publica no GitHub Pages e carimba a versão |

## Publicação e versão

Todo push na branch `main` publica a pasta `app` no GitHub Pages. O workflow troca o código da versão no `index.html`, no `sw.js` e no `versao.json`.

- O número da versão aparece no canto de baixo da barra lateral, por exemplo "Versão 4f2a1c9".
- O site confere a versão publicada a cada 5 minutos. Quando sai uma nova, aparece o aviso **Atualizar agora**.

Na primeira vez, confira em **Settings > Pages** se **Source** está em **GitHub Actions**.
