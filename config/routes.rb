Rails.application.routes.draw do
  root "bingo#index"
  get "bingo/sortear", to: "bingo#sortear"
end