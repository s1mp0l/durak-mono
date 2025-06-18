import { type PointerEventHandler, useRef, useState } from "react";
import { throttle } from "@telegram-apps/telegram-ui/dist/helpers/fuctions";
import s from "@/modules/game/components/PlayerHand/PlayerHand.module.scss";
import { TABLE_TOP_CONTAINER_ID } from "@/modules/game/utils/lib/constants.ts";
import { useGameContext } from "@/modules/game/providers/GameContext.tsx";
import { checkDOMReactContainsPoint } from "@/modules/game/utils/lib/utils.ts";
import { range } from "@telegram-apps/telegram-ui/dist/helpers/array";
import { dispatchErrorForBoundary } from "../../components/ErrorBoundary/GameErrorBoundary.tsx";
import { useTelegramInitUserData } from "@/shared/hooks/useTelegramInitData.ts";

const useCardDragging = () => {
  /* INIT DATA */
  const selectedCardRef =
    useRef<Element | null>(null);

  const playerHandElementRef =
    useRef<HTMLDivElement | null>(null);

  const [selectedCardInitialPos, setSelectedCardInitialPos] =
    useState<DOMRect | null>(null);

  const { gameService } = useGameContext();
  const { username } = useTelegramInitUserData();

  const game = gameService?.getGame();

  if (!game) {
    throw new Error("Game not available");
  }
  const player = game.getPlayer(username);

  const [isMouseDown, setIsMouseDown] = useState(false);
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

  const makeDefensiveMove = async () => {
    const cardElement = selectedCardRef.current;
    if (!cardElement || !gameService) {
      return;
    }

    let moveSuccessful = false;

    // Try to cover cards at different positions
    for (const pos of range(0, 5)) {
      try {
        const success = await gameService.coverCardOnTableTop(cardElement.id, pos);
        if (success) {
          moveSuccessful = true;
          break;
        }
      } catch (e: unknown) {
        dispatchErrorForBoundary(e as Error);
      }
    }

    if (!moveSuccessful) {
      console.warn("Failed to make defensive move");
    }
  };

  const makeAttackingMove = async () => {
    const cardElement = selectedCardRef.current;
    if (!cardElement || !gameService) {
      return;
    }

    try {
      await gameService.addCardToTableTop(username, cardElement.id);
    } catch (e: unknown) {
      dispatchErrorForBoundary(e as Error);
    }
  };
  /* --- */

  /* EVENT HANDLERS */
  const handlePointerDown: PointerEventHandler<HTMLImageElement> = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) {
      return;
    }

    setIsMouseDown(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    checkIfNewCardSelected(e.clientX, e.clientY);
  };

  const handlePointerMove: PointerEventHandler<HTMLImageElement> = throttle((e) => {
    if (e.pointerType === "mouse" && !isMouseDown) {
      return;
    }

    handleCardMove(e.clientX, e.clientY);
  }, 20);

  const handlePointerUp: PointerEventHandler<HTMLImageElement> = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) {
      return;
    }

    setIsMouseDown(false);
    e.currentTarget.releasePointerCapture(e.pointerId);

    const handleMove = async () => {
      try {
        if (checkIfIsAboveTableTop(e.clientX, e.clientY) && username) {
          if (player.action === "defend") {
            await makeDefensiveMove();
          } else {
            await makeAttackingMove();
          }
        }
      } catch (e: unknown) {
        dispatchErrorForBoundary(e as Error);
      } finally {
        resetSelectedCard();
      }
    };

    handleMove();
  };
  /* --- */

  return {
    selectedCardRef,
    playerHandElementRef,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  };
};

export {
  useCardDragging,
};
