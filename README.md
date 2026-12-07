# Romanos Pizzaria — primeira versão

## Arquivos
- `index.html`: estrutura da página.
- `css/style.css`: identidade visual e responsividade.
- `js/script.js`: banners, horário, busca, categorias, modal de tamanho e carrinho.
- `js/menu-data.js`: cardápio inicial montado a partir do documento enviado.

## Como abrir
Abra a pasta no VS Code e execute `index.html` com a extensão Live Server. Também é possível abrir o arquivo diretamente no navegador.

## Colocar os três banners
Salve as imagens na pasta `assets` com estes nomes:
- `banner-1.jpg`
- `banner-2.jpg`
- `banner-3.jpg`

Se suas imagens forem PNG ou WEBP, altere os nomes/extensões em `js/script.js` (CONFIG.banners) e nos `src` do `index.html`, ou converta para JPG.
Sugestão: usar banners horizontais com proporção aproximada de 1920 × 600 px. O site adapta o recorte em telas menores.

## Configurações necessárias em `js/script.js`
No início do arquivo, edite:
- `whatsapp`: número oficial com código do país e DDD, somente números. Enquanto estiver vazio, o botão informa que falta configurar.
- `openingTime` e `closingTime`: horário real de funcionamento.

A lógica já entende horário que passa da meia-noite (10:00 até 00:40).

## Observações importantes
- O cardápio contém 318 registros extraídos do arquivo enviado. Itens sem preço informado (R$ 0,00 no documento) aparecem como "Consulte", para não apresentar preço inventado.
- Pizzas grandes e broto foram reunidas por sabor quando os nomes permitiram identificar a correspondência. Confira os sabores/tamanhos que a pizzaria realmente oferece antes de publicar.
- O bloco "Mais pedidos" começa como sugestões e passa a ordenar os itens conforme são adicionados ao carrinho neste navegador. Para um ranking real de vendas, será necessário conectar o sistema ao histórico de pedidos do estabelecimento.
- O carrinho funciona nesta demonstração, mas não envia pedido nem calcula entrega.
- Os botões de login e finalização estão preparados visualmente, mas precisam ser conectados ao login, cadastro, cálculo de entrega e pagamento do sistema atual da Romanos.
- Não foi alterado nem substituído o sistema original. Esta é uma nova camada de interface/front-end para validação visual e funcional.

## Próximos ajustes
1. Inserir os banners oficiais e o logotipo correto.
2. Confirmar telefone, horário e preços com a Romanos.
3. Integrar login, dados de cliente, entrega e pagamento ao sistema existente.
4. Receber imagens reais dos produtos e associá-las aos itens do cardápio.
