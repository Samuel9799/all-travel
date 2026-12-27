# Modo privado hospedado (beta)

[Baixe o projeto completo v0.2.1](../All_Travel_0.2.1.zip) e extraia. O guia integral está em `docs/HOSTING.md` dentro do ZIP.

O GitHub Pages é uma demonstração estática sem backend, e não permite criar grupos protegidos por senha. Em sua própria implantação HTTPS com Netlify Functions e Blobs, configure uma chave de administração privada e os limites do plano antes de criar grupos. Use a configuração de participantes, prazo e senha no gerador hospedado. Não coloque chaves ou senhas no HTML, JSON ou repositório. A criação pública para terceiros exige controles adicionais de acesso e quota.

A expiração bloqueia acessos e expurga o armazenamento ativo do grupo; arquivos exportados, cópias, backups e logs do provedor não podem ser apagados pelo app. Teste a implantação em ambiente separado antes de usar dados reais.
