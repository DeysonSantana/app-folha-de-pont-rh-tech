# ⏱️ RH-Tech - Ponto Eletrônico & Banco de Horas

Um simulador corporativo de registro de ponto eletrônico desenvolvido para automatizar o controle de jornadas de trabalho e o cálculo de banco de horas. A aplicação permite que o colaborador insira a data e os horários de entrada e saída, processando a matemática do tempo em tempo real e mantendo um histórico persistente.

Este projeto faz parte do módulo prático avançado de **JavaScript: Estruturas de Dados, Manipulação de Datas e Persistência**.

---

## 🚀 Funcionalidades

- **Cálculo de Jornada Automatizado:** Converte os horários de entrada e saída informados e calcula a quantidade exata de horas e minutos trabalhados.
- **Validação de Consistência:** Impede o registro de pontos onde o horário de saída seja inferior ao horário de entrada.
- **Persistência de Dados (LocalStorage):** Os registros ficam salvos na memória do navegador. O usuário pode atualizar a página ou fechar o navegador sem perder seu histórico.
- **Gerenciamento de Registros:** Permite a exclusão individual de linhas do histórico, atualizando dinamicamente a interface e a memória cache.
- **Interface Responsiva:** Desenvolvida com CSS Flexbox para organizar o painel de inserção e a tabela de histórico de forma limpa e adaptável.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estrutura semântica para o formulário de ponto (`input type="time"`, `input type="date"`) e tabelas de dados.
- **CSS3:** Design moderno, variáveis de ambiente (:root) e alinhamento de componentes via Flexbox.
- **JavaScript (ES6+):** Motor lógico, manipulação de estados e tratamento do ecossistema do DOM.

---

## 🧠 Conceitos JavaScript Aplicados

Este projeto consolida a transição da lógica pura para aplicações orientadas a estado e dados persistentes:

1. **Manipulação Avançada de Datas (`new Date`):** Uso do construtor nativo do JavaScript combinado com a especificação ISO (`AAAA-MM-DDTHH:MM`) para criar instâncias de tempo precisas.
2. **Matemática do Tempo:** Subtração de instâncias temporais para obtenção de resíduos em milissegundos e conversão lógica matemática para horas e minutos reais.
3. **Persistência de Dados (JSON + Web Storage):** Uso de `localStorage.setItem()` e `JSON.stringify()` para salvar os dados, além de `JSON.parse()` e tratamento com blocos `try...catch` para ler os dados de forma segura.
4. **Métodos de Iteração de Array (`forEach`):** Varredura completa do banco de dados em memória para renderização limpa da tabela HTML.
5. **Gerenciamento de Estado (Single Source of Truth):** A interface é mantida como um reflexo direto do array de dados. Qualquer alteração no array (`push` para adicionar, `splice` para deletar) dispara o ciclo de reconstrução da tela.
6. **API de Internacionalização (`Intl.DateTimeFormat`):** Formatação automatizada de datas para o padrão brasileiro (`pt-BR`), blindando o sistema contra quebras de texto por manipulação de string manual.

---

## 📁 Estrutura das Pastas

```text
ponto-eletronico/
├── index.html   # Estrutura do formulário e tabela de histórico
├── style.css    # Estilização visual e responsividade (Flexbox)
└── app.js       # Tratamento lógico do tempo, DOM e LocalStorage