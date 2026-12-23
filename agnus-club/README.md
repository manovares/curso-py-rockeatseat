# Agnus Club

Loja virtual estática (HTML, CSS e JavaScript, sem dependências).

Para rodar: `python3 -m http.server 8000` nesta pasta e abra http://localhost:8000.

## Antes de vender

Edite `js/produtos.js`:

- `LOJA.whatsapp`: número que recebe os pedidos. Vazio, o cliente só copia o pedido.
- `PRODUTOS` e `MEDIDAS`: os preços e medidas atuais são exemplos.
- `LOJA.demonstracao`: mude para `false` quando os dados forem reais.
- Fotos: troque os arquivos `img/<id>-<cor>.webp` mantendo o nome. As atuais são ilustrações.

Não há pagamento online: o pedido vira uma mensagem e o pagamento é combinado com o cliente.
