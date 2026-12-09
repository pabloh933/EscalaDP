# Como ligar a nuvem do Escala DP

Com a nuvem ligada, qualquer pessoa com o link vê a escala da equipe e pode ajustar a ordem e as voltas do DP só no próprio aparelho, para copiar o horário. Quem entra com login importa meses e edita a escala para todos. As mudanças aparecem para os outros em até 30 segundos.
Você faz isto uma vez. O nome dos botões do Firebase pode mudar um pouco.

## 1. Criar o projeto

1. Entre em <https://console.firebase.google.com> e crie um projeto novo, por exemplo `escala-dp`, no plano grátis (Spark). Pode desligar o Google Analytics.
   Use um projeto separado do Meu Serviço e do Meu Dinheiro: cada projeto tem um conjunto só de regras.
2. Em **Firestore Database**, crie o banco no modo **produção**, no local `southamerica-east1` (São Paulo). O local não pode ser trocado depois.
3. Em **Authentication > Método de login**, ative **E-mail/senha**.
4. Em **Authentication > Usuários**, adicione o e-mail e uma senha para cada pessoa que vai usar a escala.
5. Em **Authentication > Configurações > Ações do usuário**, desligue a criação de contas. Assim, só você cria logins.

## 2. Preencher o config.js

1. Em **Configurações do projeto > Seus apps**, adicione um app **Web** (o ícone `</>`).
2. Copie `apiKey` e `projectId` para o arquivo `app/config.js`:

```js
window.ED_CLOUD = {
  apiKey: 'AIza...',
  projectId: 'escala-dp-xxxxx'
};
```

Esses dois valores não são senhas. Quem protege os dados são o login e as regras do passo 3.

## 3. Proteger o banco

Sem este passo, o login funciona, mas o site mostra "Erro na nuvem".

1. No Firebase, abra **Firestore Database > Regras**.
2. Apague o que estiver lá e cole todo o conteúdo do arquivo `firestore.rules`.
3. Clique em **Publicar**.

## 4. Subir para o GitHub

No repositório EscalaDP, em **Add file > Upload files**, envie:

- `app/config.js` (já preenchido)
- `app/index.html`
- `firestore.rules` e este `NUVEM.md` (só para guardar)

Espere a aba **Actions** ficar verde.

## 5. Primeiro acesso

1. No computador onde está a escala mais completa, abra <https://pabloh933.github.io/EscalaDP/>.
2. Na barra lateral, clique em **Entrar na nuvem** e entre com o seu login.
3. Como a nuvem está vazia, a escala deste computador é enviada para ela. Espere aparecer **Sincronizado**.
4. Depois, os outros entram com os logins deles. Para eles, a escala da nuvem substitui a do aparelho.

## Bom saber

- Sem login, a pessoa vê a escala da equipe. Se mudar a ordem ou as voltas do DP, isso fica só no aparelho dela, e o botão **Voltar à ordem da escala** desfaz.
- Se duas pessoas mudarem o mesmo dia ao mesmo tempo, o site junta as duas mudanças. Se as duas mexerem na mesma coisa, fica a última que chegou.
- Importar um mês, apagar um mês e **Voltar ao original** valem para todos.
- O plano grátis do Firebase aguenta com folga uma equipe desse tamanho: o site lê um documento só a cada 30 segundos, e só quando a aba está aberta.
- Para limitar o uso da `apiKey`, abra <https://console.cloud.google.com/apis/credentials>, escolha a chave e, em **Sites**, permita só `https://pabloh933.github.io/*`.
