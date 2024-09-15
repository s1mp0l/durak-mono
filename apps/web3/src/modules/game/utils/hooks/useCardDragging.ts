import { type TouchEventHandler, useRef, useState } from "react";
import { throttle } from "@telegram-apps/telegram-ui/dist/helpers/fuctions";
import s from "@/modules/game/components/PlayerHand/PlayerHand.module.scss";
import { TABLE_TOP_CONTAINER_ID } from "@/modules/game/utils/lib/constants.ts";
import { useGame } from "@/modules/game/utils/hooks/useGame.ts";
import { usePlayerUserName } from "@/modules/game/utils/hooks/usePlayerUserName.ts";
import { checkDOMReactContainsPoint } from "@/modules/game/utils/lib/utils.ts";
import { range } from "@telegram-apps/telegram-ui/dist/helpers/array";

const useCardDragging = () => {
  /* INIT DATA */
  const selectedCardRef =
    useRef<Element | null>(null);

  const playerHandElementRef =
    useRef<HTMLDivElement | null>(null);

  const [selectedCardInitialPos, setSelectedCardInitialPos] =
    useState<DOMRect | null>(null);

  const { game, updateGame } = useGame();

  const username = usePlayerUserName();

  const player = game.getPlayer(username);
  /* --- */

  /* HELPERS */
  const resetSelectedCard = () => {
    const cardElement = selectedCardRef.current;
    if (!cardElement) {
      return;
    }

    const element = cardElement as HTMLElement;

    element.style.transform = "";
    element.classList.remove(s.moving);
    selectedCardRef.current = null;
    setSelectedCardInitialPos(null);
  };

  const handleCardSelect = (cardElement: Element) => {
    selectedCardRef.current = cardElement;
    setSelectedCardInitialPos(cardElement.getBoundingClientRect());
  };

  const checkIfNewCardSelected = (x: number, y: number) => {
    const newCard = document.elementFromPoint(x, y);
    if (
      newCard &&
      newCard.tagName === "IMG" && // TODO THIS SHOULD BE REAL CHECK THAT IT IS CARD
      checkIfTouchWithinHand(x, y) &&
      newCard !== selectedCardRef.current
    ) {
      resetSelectedCard();
      handleCardSelect(newCard);
    }
  };

  const checkIfIsAboveTableTop = (x: number, y: number) => {
    const tableTopElement = document.getElementById(TABLE_TOP_CONTAINER_ID);
    if (!tableTopElement) {
      return false;
    }
    const tableTopRect = tableTopElement.getBoundingClientRect();

    return checkDOMReactContainsPoint(tableTopRect, x, y);
  };

  const checkIfTouchWithinHand = (_: number, y: number): boolean =>
    !!playerHandElementRef.current &&
    y >= playerHandElementRef.current.getBoundingClientRect().top &&
    y <= playerHandElementRef.current.getBoundingClientRect().bottom;

  const handleCardMove = (x: number, y: number) => {
    checkIfNewCardSelected(x, y);

    if (!selectedCardRef.current || !selectedCardInitialPos) {
      return;
    }

    // handle card dragging
    if (
      !checkIfTouchWithinHand(x, y) &&
      selectedCardRef.current &&
      !!selectedCardInitialPos
    ) {
      const offsetX = selectedCardInitialPos.width / 2;
      const offsetY = selectedCardInitialPos.height / 2;

      const dx = x - selectedCardInitialPos.x - offsetX;
      const dy = y - selectedCardInitialPos.y - offsetY;

      const cardElement = (selectedCardRef.current as HTMLElement);
      cardElement.style.transform = `translate(${dx}px, ${dy}px)`;
      cardElement.classList.add(s.moving);
    }
  };

  const makeDefensiveMove = () => {
    const cardElement = selectedCardRef.current;
    if (!cardElement) {
      return;
    }

    range(0, 5).forEach((pos) => {
      try {
        game.coverCardOnTableTop(cardElement.id, pos);
      } catch (e: unknown) {
        console.log((e as Error).message);
      }
    });

    updateGame();
  };

  const makeAttackingMove = () => {
    const cardElement = selectedCardRef.current;
    if (!cardElement) {
      return;
    }

    try {
      game.addCardToTableTop(username, cardElement.id);
    } catch (e: unknown) {
      console.log((e as Error).message);
    }

    updateGame();
  };
  /* --- */

  /* EVENT HANDLERS */
  const handleTouchStart: TouchEventHandler<HTMLImageElement> = (e) => {
    const touch = e.touches[0];
    checkIfNewCardSelected(touch.clientX, touch.clientY);
  };

  const handleTouchMove: TouchEventHandler<HTMLImageElement> = throttle((e) => {
    const touch = e.touches[0];
    handleCardMove(touch.clientX, touch.clientY);
  }, 20);

  const handleTouchEnd: TouchEventHandler<HTMLImageElement> = (e) => {
    const touch = e.changedTouches[0];
    if (!touch) {
      return;
    }

    // handle card drop onto table
    if (checkIfIsAboveTableTop(touch.clientX, touch.clientY) && username) {
      if (player.action === "defend") {
        makeDefensiveMove();
      } else {
        makeAttackingMove();
      }
    }

    resetSelectedCard();
  };
  /* --- */

  return {
    selectedCardRef,
    playerHandElementRef,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
  };
};

export {
  useCardDragging,
};
