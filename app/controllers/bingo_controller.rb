class BingoController < ApplicationController
  def index
  end

  def sortear
    numero = rand(1..99)
    render json: { numero: numero }
  end
end