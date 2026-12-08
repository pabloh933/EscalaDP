# Escala DP

Site para montar a escala diária dos analistas (manhã e tarde) e o horário de DP em rodízio.

- Importa o arquivo `escala_online.xls` do mês e monta todos os dias: quem está em cada turno, o suporte e quem está ausente (férias, DSR, compensação, feriado).
- Mostra a cobertura das áreas e distribui as áreas pelos modelos de 1 a 6 analistas.
- Monta o DP arrastando os presentes, calcula os intervalos e copia o texto pronto.
- Copia a semana para o Excel com as cores da planilha.

Os dados ficam salvos no navegador de quem usa. Use **Equipe e áreas > Copiar backup** para levar para outro aparelho.

## Publicação

Todo push na branch `main` publica a pasta `app` no GitHub Pages (`.github/workflows/publicar.yml`).
Na primeira vez, confira em **Settings > Pages** se **Source** está em **GitHub Actions**.
