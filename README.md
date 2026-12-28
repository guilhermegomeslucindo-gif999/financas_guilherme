# Finanças do Guilherme

Painel de gastos, ganhos e caixinhas. A Vercel mostra a página e o Supabase guarda os dados, então tudo continua salvo quando você fecha, troca de aparelho ou publica uma versão nova.

## O que já está pronto
O banco já está criado no projeto **guilhermegomeslucindo-gif999's Project** do Supabase e o `config.js` aponta para ele. O `supabase.sql` é só uma cópia, não precisa rodar.

O painel pede um código de 3 números ao abrir. O código é conferido no banco e não está em nenhum arquivo daqui. A cada 5 erros o acesso trava por um tempo que vai aumentando (15 minutos, 30 minutos, 1 hora, até 24 horas).

## 1. GitHub e Vercel
1. Descompacte o zip. No GitHub, crie um repositório (pode ser privado) e envie **os arquivos de dentro da pasta**, com o `index.html` na raiz.
2. Na Vercel, clique em **Add New > Project**, escolha o repositório, deixe **Framework Preset: Other** e clique em **Deploy**. Não há comando de build.

## 2. No celular
Abra o endereço da Vercel, digite o código e use **Adicionar à Tela de Início** no menu do navegador. Ele abre como um app.

## Se algo não funcionar
- **Dados não carregam depois de muito tempo sem uso**: o Supabase gratuito pausa projetos parados. Abra o projeto no painel dele e clique em **Restore**. Os dados voltam.
