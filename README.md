# Formulário de Inscrição — Programa Trilhas

Página de inscrição desenvolvida para o **Programa Trilhas (Inova Maranhão)**, com layout dividido entre o formulário do participante e a identidade visual do programa, contando com máscaras automáticas e validação de campos em JavaScript.

## Funcionalidades

- **Validação em tempo real e no envio:** verificação automática ao sair do campo (`blur`) e ao enviar o formulário (`submit`) para nome completo, data de nascimento, CPF, sexo, e-mail, telefone e aceite dos termos.
- **Máscaras de entrada:** formatação automática durante a digitação para CPF (`000.000.000-00`) e telefone (`(00) 00000-0000`).
- **Feedback visual:** destaque das bordas dos campos inválidos e exibição dinâmica de mensagens de erro abaixo de cada input.
- **Identidade visual:** coluna lateral dedicada ao Programa Trilhas com ilustração temática.

## Estrutura do projeto

```text
├── imagem/
│   └── menino-estudando.png
├── index.html
├── style.css
├── script.js
└── README.md