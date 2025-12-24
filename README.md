# 🎄 Bingo de Natal Elias

Sistema de Bingo temático de Natal com design fullscreen e animações interativas.

![Ruby](https://img.shields.io/badge/Ruby-3.3.0-red?logo=ruby)
![Rails](https://img.shields.io/badge/Rails-8.0.0-red?logo=rubyonrails)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.0-blue?logo=tailwindcss)

## 🚀 Instalação

```bash
git clone https://github.com/TiagosailE/Bingo.git
cd Bingo
bundle install
rails db:create
./bin/dev
```

Acesse: `http://localhost:3000`

## 🛠️ Stack

- Ruby 3.3.0
- Rails 8.0.0
- PostgreSQL
- Tailwind CSS
- Vanilla JavaScript

##Estrutura Principal

```
app/
├── assets/stylesheets/bingo.css    # Animações customizadas
├── javascript/bingo.js              # Lógica do sorteio
├── controllers/bingo_controller.rb
└── views/bingo/index.html.erb      # Interface principal
```

```bash
./bin/dev                    # Inicia Rails + Tailwind watch
rails server                 # Apenas Rails
rails tailwindcss:build      # Compila Tailwind
```
