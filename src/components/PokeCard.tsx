import "./PokeCard.css";
import { Card } from "./Card";
import type { ComponentProps } from "react";

type PokeCardProps = {
  pokeId: number;
};

export function PokeCard({
  className,
  pokeId,
  ...props
}: ComponentProps<typeof Card> & PokeCardProps) {
  return (
    <Card
      data-slot="card"
      className={`pk-poke-card ${className || ""}`}
      {...props}
    >
      <img
        className="pk-poke-card__image"
        src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/25.gif"
        alt="Bulbasaur"
      />
      <div className="pk-poke-card__content">
        <h2>#{pokeId}</h2>
        <p>Pikachu</p>
      </div>
    </Card>
  );
}
