# Finanças do Guilherme

Painel de gastos, ganhos e caixinhas. A Vercel mostra a página e o Supabase guarda os dados, então tudo continua salvo quando você fecha, troca de aparelho ou publica uma versão nova.

## O que já está pronto
A tabela `financas` já foi criada no projeto **guilhermegomeslucindo-gif999's Project** do Supabase, e o `config.js` já aponta para ele. O arquivo `supabase.sql` fica só como cópia, não precisa rodar.

## 1. Seu login
Se você já tem usuário e senha nesse projeto, use os mesmos. Se não tem, abra o projeto no [Supabase](https://supabase.com/dashboard), vá em **Authentication > Users > Add user > Create new user**, coloque e-mail e uma senha forte e marque **Auto Confirm User**.

## 2. GitHub e Vercel
1. Descompacte o zip. No GitHub, crie um repositório (pode ser privado) e envie **os arquivos de dentro da pasta**, com o `index.html` na raiz.
2. Na Vercel, clique em **Add New > Project**, escolha o repositório, deixe **Framework Preset: Other** e clique em **Deploy**. Não há comando de build.

## 3. No celular
Abra o endereço da Vercel, entre e use **Adicionar à Tela de Início** no menu do navegador. Ele abre como um app.

## Se algo não funcionar
- **"Falta conectar o banco"**: `config.js` está vazio ou a versão nova ainda não subiu.
- **"Falta criar a tabela"**: rode o `supabase.sql` no SQL Editor do projeto que está no `config.js`.
- **Dados não carregam depois de muito tempo sem uso**: o Supabase gratuito pausa projetos parados. Abra o projeto no painel dele e clique em **Restore**. Os dados voltam.
