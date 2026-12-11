CodeLab – Plataforma de Cursos e Eventos de Tecnologia

Protótipo de página web desenvolvido para a prova de Desenvolvimento Web, usando HTML, CSS e JavaScript puros. A página apresenta cursos e eventos de tecnologia, com cronograma, busca de cursos e inscrição de alunos.

Site publicado: https://joao-ricardo777.github.io/Prova_Programa-o_Web/

Equipe
Integrante	Matrícula
Andre Luis	20251110478
João Ricardo	20251110628
Marcus Vinicius	20251112828
Wendel Torres	20251111781
Tecnologias
HTML5 com tags semânticas (header, nav, main, section, footer)
CSS3 em arquivo externo, sem estilo inline
JavaScript (ES6) para validação e simulação de sessão
Estrutura do projeto
├── index.html            # Estrutura da página e formulários
├── estilo.css            # Estilos (seletores filho > e descendente)
├── script.js             # Validação de idade e localStorage
├── imagens/
│   └── banner.svg        # Imagem da página inicial
├── relatorio_tecnico.docx
└── README.md
Funcionalidades
Página semântica com título, textos, imagem com alt, links, lista de benefícios e tabela de cronograma.
Busca de cursos (GET): os filtros aparecem na URL, por exemplo index.html?busca=sql&modalidade=online, e a página exibe os parâmetros recebidos.
Inscrição de aluno (POST): formulário com nome, e-mail, idade e senha. O HTML traz um comentário explicando por que dados pessoais e senhas não devem trafegar por GET.
Validação de idade em JavaScript:
menos de 16 anos: exibe um aviso e impede o envio;
16 anos ou mais: confirma a elegibilidade e salva o nome no localStorage.
Simulação de sessão: o nome salvo é lido nas visitas seguintes e exibido no cabeçalho como "Olá, nome!".
