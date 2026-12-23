# KW TeK Máquinas e Locações

Site estático em português para locação de equipamentos em Rondonópolis e região. O catálogo, os horários e os contatos estão em HTML. A página inicial funciona mesmo com o JavaScript desativado.

## Publicação na Hostinger

No hPanel, use um site PHP/HTML com integração Git. Conecte a conta do GitHub em **Sites → Gerenciar → Git** e selecione estas opções.

| Campo | Valor |
| --- | --- |
| Repositório | `RodNegocios/KWTEC` |
| URL, se solicitada | `https://github.com/RodNegocios/KWTEC.git` |
| Branch | `main` |
| Pasta de origem | `./` (raiz do repositório) |
| Pasta de destino | `public_html` (raiz do domínio) |
| Comandos de instalação e build | Nenhum |

Se o painel antigo pedir apenas o caminho de instalação relativo a `public_html`, deixe o campo vazio. Use um destino vazio na primeira implantação. Se já houver um site, faça backup antes de substituí-lo. Evite uma pasta intermediária como `public_html/KWTEC`.

Após a implantação, confira se `index.html`, `.htaccess`, `404.html` e `assets/` ficam diretamente em `public_html`. Ative a implantação automática da `main` se desejar que futuros commits atualizem o domínio.

[Instruções de integração Git da Hostinger](https://www.hostinger.com/support/1583302-how-to-deploy-a-git-repository-in-hostinger/)

## Conferência no domínio

1. Abra a raiz do domínio em uma janela privada. Verifique a capa, a marca e os botões de contato. Se surgir a página padrão da hospedagem, confira a pasta de destino, arquivos de índice anteriores e o cache.
2. Acesse `/#equipamentos`, atualize a página e confira as fotos e o orçamento de cada produto. Os links abrem o WhatsApp com a mensagem pronta. O visitante decide se envia.
3. Abra `/contato` e `/catalogo`. O servidor deve direcionar para as seções correspondentes. Os links internos com `#` funcionam também em servidores estáticos sem reescrita.
4. Acesse um endereço inexistente. A resposta deve manter o status HTTP 404 e mostrar a página de recuperação. Um arquivo JS ausente também deve devolver 404, evitando que o navegador receba a página inicial no lugar de um script.

## Arquivos e manutenção

- `index.html` reúne o catálogo, o endereço, os horários, os links de atendimento e os dados estruturados. Ao alterar um contato, atualize também as mensagens dos produtos, o rodapé e a página de erro.
- `assets/images/` contém versões WebP responsivas, o ícone e a capa ilustrativa gerada a partir da foto da minicarregadeira. A galeria usa as fotos do repositório. Os nomes dos arquivos identificam cada equipamento e a largura em pixels.
- `assets/fonts/` inclui Inter e sua licença. O site carrega fontes, imagens, estilos e scripts localmente.
- `assets/css/site.css` controla o layout, o encaixe suave no desktop e as preferências de movimento reduzido.
- `assets/js/site.js` adiciona menu móvel, controles do catálogo e galeria com teclado e gestos.
- `.htaccess` define a página inicial e a resposta de erro. Os atalhos e o bloqueio do acesso web aos originais usam regras de reescrita para a raiz do domínio.
- `originais/` preserva os sete PNGs e o briefing enviados. A avaliação e os horários foram transcritos desse material e precisam de revisão quando mudarem.

Para conferir o site localmente, rode `python3 -m http.server 8000` na raiz e abra [localhost](http://localhost:8000/). O servidor do Python ignora `.htaccess`. Confira as regras de redirecionamento e a página de erro no servidor da hospedagem.
