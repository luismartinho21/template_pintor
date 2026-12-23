# Template Pintor — Website Institucional & Estúdio Interativo de Cores

> **Demo ao vivo (GitHub Pages):** [https://luismartinho21.github.io/template_pintor/](https://luismartinho21.github.io/template_pintor/)

Template moderno desenvolvido em **React + TypeScript + Tailwind CSS (Vite)** para pintores e empresas de pintura de interiores, fachadas e acabamentos decorativos.

## Funcionalidades Principais

- **Estúdio Interativo de Paletas de Cores:**
  - 3 ambientes interativos em tempo real (**Sala de Estar**, **Quarto** e **Fachada Exterior**).
  - Pintura independente de **Parede Principal**, **Parede de Destaque** e **Teto / Rodapés** (clicando diretamente nas superfícies ou no painel).
  - **5 Paletas Curadas** (*Neutros & Nórdico*, *Terracota & Terra*, *Verde Botânico*, *Azul Costeiro*, *Urbano & Sofisticado*) + **Seletor de Cor Livre** + **Tipo de Acabamento** (*Mate*, *Acetinado*, *Esmalte*).
  - Integração direta com o Simulador de Pré-Orçamento (as cores escolhidas são anexadas automaticamente ao pedido).
- **Simulador de Pré-Orçamento de Pintura:** Cálculo rápido por m², interior/exterior/lacagem, estado das paredes e tetos, com envio direto via WhatsApp ou E-mail.
- **Serviços & Portfólio com Paletas Aplicadas:** Mostra as amostras de cores utilizadas em cada projeto.

## Como Personalizar

Edite apenas o ficheiro `src/data/painterData.ts` para alterar o nome da empresa, contactos, paletas, serviços e trabalhos.

## Desenvolvimento Local

```bash
npm install
npm run dev
```

## Build de Produção

```bash
npm run build
```
