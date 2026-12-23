# Projeto Farol: site e inscrições

Site público com as aulas do Projeto Farol e dois formulários ligados a uma planilha.
Feito com HTML, CSS e JavaScript, sem custo de hospedagem.

| Parte | Quem usa | Ferramenta |
|---|---|---|
| Site com as aulas | Comunidade | GitHub Pages |
| Pré-inscrição de novos alunos | Famílias | Google Forms |
| Registro de quem já participa | Liderança | Google Forms |
| Inscrições e painel de vagas (privada) | Liderança | Planilhas Google |
| Aulas, horários e vagas do site | Liderança | Planilhas Google |

## 1. Abrir no VS Code
1. Extraia o arquivo .zip.
2. No VS Code: **Arquivo > Abrir Pasta** e escolha `projeto-farol-site`.
3. Em **Extensões**, instale **Live Server** (gratuita).
4. Clique com o botão direito em `index.html` e escolha **Open with Live Server**.

## 2. Criar os formulários e a planilha
1. Entre em https://script.google.com com a conta Google que será dona dos dados. O ideal é uma conta da base.
2. Clique em **Novo projeto** e apague o que estiver escrito.
3. Cole todo o conteúdo de `google/criar-formularios.gs` e salve.
4. Escolha a função **criarTudo** e clique em **Executar**.
5. O Google vai pedir autorização. Pode aparecer o aviso de app não verificado, porque o script é seu e não passou por revisão. Leia as permissões antes de aceitar.
6. No **Registro de execução** aparecem quatro links: famílias, equipe, inscrições (privada) e conteúdo do site.
7. Abra os dois formulários em uma janela anônima para confirmar que funcionam sem a sua conta.

Execute uma vez só. Se executar de novo, ele apenas mostra os mesmos links.

## 3. Ligar o formulário ao site
1. Abra `config.js`.
2. Cole o link das **famílias** em `linkFormulario`, entre as aspas.
3. Confira os horários e preencha as idades, as vagas, o local e as respostas pelos dados reais.
4. Quando a liderança aprovar, mude `demonstracao` para `false`.

Se mudar as aulas, mude também a pergunta "Quais aulas?" nos dois formulários e a coluna Turma no Painel.

## 4. Publicar de graça
1. Crie uma conta em https://github.com.
2. Clique em **New repository**, use o nome `projeto-farol` e deixe **Public**.
3. Clique em **uploading an existing file** e arraste tudo o que está dentro da pasta. O `index.html` precisa ficar solto, não dentro de outra pasta.
4. Clique em **Commit changes**.
5. Vá em **Settings > Pages**. Em **Branch**, escolha `main` e `/ (root)`, e salve.
6. Espere alguns minutos. O endereço será `https://SEU-USUARIO.github.io/projeto-farol/`.

## 5. Administrar o site pela planilha
Assim a liderança muda aulas, idades, horários e vagas sem mexer em código.
1. Abra a planilha **Projeto Farol - Conteúdo do site 2027 (pública)**. Confira o nome: a de **Inscrições** nunca pode ser publicada.
2. Clique em **Arquivo > Compartilhar > Publicar na Web**.
3. Escolha a aba **Aulas** e o formato **Valores separados por vírgula (.csv)**, e clique em **Publicar**.
4. Copie o link e cole em `planilhaConteudo`, no `config.js`. Envie o arquivo novo ao GitHub.
5. Compartilhe essa planilha, como editor, com quem vai administrar.

Depois disso, basta editar a planilha. O site pode levar alguns minutos para mostrar a mudança. Uma linha nova cria uma aula nova no site, mas a opção também precisa ser incluída nos dois formulários e no Painel.

## 6. Colocar dentro do site da base
Quem faz isso é a pessoa que administra o WordPress da base.
1. Publique o site antes (parte 4 ou Vercel).
2. Abra `wordpress/codigo-para-o-site-da-base.html` e troque `SEU-ENDERECO` nas duas linhas.
3. No WordPress, edite a página **Projeto Farol**, adicione um bloco de código (no construtor Avada, **Code Block**; no editor padrão, **HTML personalizado**) e cole tudo.
4. Veja a prévia no computador e no celular antes de atualizar.

Se for mais simples, use só um botão "Aulas e inscrição" com o link do site.

## Logo
`logo.png` pertence ao Projeto Farol e `logo-jocum-foz.png` à Jocum Foz. As duas são usadas com autorização da liderança. Para trocar pela versão original, salve o arquivo novo com o mesmo nome.

## Cuidados com os dados
- O repositório é público: nunca envie nomes, telefones, prints ou a planilha para o GitHub.
- Não coloque no site nem no GitHub o link da equipe ou o da planilha de inscrições.
- Só a planilha de conteúdo pode ser publicada na web. Nunca escreva dados pessoais nela.
- Compartilhe a planilha de inscrições só com a liderança, por e-mail, nunca com "qualquer pessoa com o link".
- Apague as respostas de teste antes do uso real.
