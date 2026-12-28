# Finanças do Guilherme

Painel de gastos, ganhos, contas do mês e caixinhas. A Vercel mostra a página e o Supabase guarda os dados, então nada se perde quando você fecha, troca de aparelho ou publica uma versão nova.

## Atualizar para esta versão
Descompacte o zip e envie **os arquivos de dentro da pasta** para o mesmo repositório do GitHub, substituindo os antigos. A pasta `api` precisa ir junto. A Vercel atualiza sozinha. O banco já está pronto e o `supabase.sql` é só uma cópia, não precisa rodar.

## Ligar a IA
O painel funciona sem isso. A tela **Perguntar** precisa de uma chave da Anthropic, que é paga por uso e separada da assinatura do Claude.

Com a chave, a IA também ajuda a entender o que você fala em **Falar**. Sem ela, o próprio painel separa os nomes e os valores.

1. Entre em https://platform.claude.com, coloque um pouco de crédito e crie uma chave em **API Keys**. Vale definir um limite de gasto por mês.
2. Na Vercel, abra o projeto, vá em **Settings > Environment Variables** e crie `ANTHROPIC_API_KEY` com a chave como valor.
3. Em **Deployments**, abra o menu do último e clique em **Redeploy**.

Nunca coloque essa chave no GitHub nem no `config.js`. A cada pergunta, um resumo dos seus números e os registros mais recentes são enviados para a Anthropic responder.

## Código de acesso
O código de 3 números é conferido no banco e não está em nenhum arquivo daqui. A cada 5 erros o acesso trava por um tempo que vai aumentando (15 minutos até 24 horas).

## Falar os itens
O navegador pede permissão para usar o microfone na primeira vez. Quem transcreve é o serviço de voz do próprio navegador. Se ele não tiver essa função, toque no campo de texto e use o microfone do teclado.

## No celular
Abra o endereço da Vercel, digite o código e use **Adicionar à Tela de Início** no menu do navegador.

## Se algo não funcionar
- **Dados não carregam depois de muito tempo sem uso**: o Supabase gratuito pausa projetos parados. Abra o projeto no painel dele e clique em **Restore**. Os dados voltam.
