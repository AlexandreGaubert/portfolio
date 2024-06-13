import classNames from 'classnames';
import { useRef, useState, useEffect } from 'react';
import './SnapScroller.scss';

function diff(x: number, y: number) {
  if (Math.sign(x) === Math.sign(y)) {
    return Math.abs(x - y);
  } else {
    return Math.abs(x) + Math.abs(y);
  }
}

const PAGE_COMPONENT_NAME = 'SnapScrollerPage';

enum ScrollDirection {
  UP,
  DOWN,
}

interface Props {
  children: React.ReactNode;
  currentSectionID: number;
  onSectionIDChange: (sectionId: number | ((old: number) => number)) => void;
}

export default function SnapScrollerComponent({
  children,
  currentSectionID,
  onSectionIDChange,
}: Props) {
  const divRef = useRef<HTMLDivElement>(null);
  const [scrollHeight, setScrollHeight] = useState<number>(0);

  const isScrolling = useRef<boolean>(false);
  const isTouching = useRef<boolean>(false);
  const lastTouchY = useRef<number>(0);

  function moveSection(direction: ScrollDirection) {
    // Si un scroll est en cours on s'arrête
    if (isScrolling.current) return;

    // On vérifie d'abord que la section courante n'est pas "scrollable"
    const currentSection = document.querySelector(`div[data-sectionid="${currentSectionID}"]`);
    const canScroll = currentSection && currentSection.scrollHeight > currentSection.clientHeight;
    const isEndOfScroll =
      currentSection &&
      currentSection.scrollTop + (currentSection as any).offsetHeight > currentSection.scrollHeight;

    // Si elle est "scrollable" et qu'elle n'est pas au bout de son scroll, on annule l'event pour laisser le scroll se faire
    if (canScroll && !isEndOfScroll) return;

    const maxSectionCount = document.querySelectorAll('.page').length - 1;

    if (direction === ScrollDirection.DOWN) {
      if (currentSectionID === maxSectionCount) return;

      isScrolling.current = true;
      setTimeout(() => (isScrolling.current = false), 700);
      onSectionIDChange((sectionId) => (sectionId >= maxSectionCount ? sectionId : sectionId + 1));
    } else if (direction === ScrollDirection.UP) {
      if (currentSectionID === 0) return;

      isScrolling.current = true;
      setTimeout(() => (isScrolling.current = false), 700);
      onSectionIDChange((sectionId) => (sectionId <= 0 ? sectionId : sectionId - 1));
    }
  }

  function handleOnWheel(e: React.WheelEvent<HTMLDivElement>) {
    if (e.deltaY > 0) {
      moveSection(ScrollDirection.DOWN);
    } else if (e.deltaY < 0) {
      moveSection(ScrollDirection.UP);
    }
  }

  function handleTouchMove(e: React.TouchEvent<HTMLDivElement>) {
    // On veut pouvoir scroller à l'intérieur d'un textarea
    if ((e.target as any).tagName === 'TEXTAREA') {
      return;
    }

    const touchY = e.touches[0].screenY;
    const STEP = 10;

    if (lastTouchY.current === 0 || isTouching.current === false) {
      lastTouchY.current = touchY;
      isTouching.current = true;
      return;
    }

    if (diff(touchY, lastTouchY.current) >= STEP) {
      if (lastTouchY.current - touchY < 0) {
        moveSection(ScrollDirection.UP);
      }

      if (lastTouchY.current - touchY > 0) {
        moveSection(ScrollDirection.DOWN);
      }

      lastTouchY.current = touchY;
    }
  }

  function handleTouchEnd() {
    isTouching.current = false;
  }

  const pagesProps = (children as any)
    .filter((child: any) => child.type.displayName === PAGE_COMPONENT_NAME)
    .map((child: any) => {
      console.log(child.type.displayName);

      return child.props;
    });
  const pagesLabels = pagesProps.map((page: any) => page.label);

  useEffect(() => {
    let heightSum = 0;

    for (let index = 0; index < currentSectionID; index++) {
      const section = document.querySelector(`div[data-sectionid="${index}"]`);

      heightSum += section?.getBoundingClientRect()?.height ?? 0;
    }

    setScrollHeight(heightSum);
    isScrolling.current = true;

    setTimeout(() => (isScrolling.current = false), 700);
  }, [currentSectionID]);

  return (
    <div className="snap-scroller-container">
      <div id="dot-nav">
        {Array(pagesProps.length)
          .fill(' ')
          .map((el, index) => (
            <div
              key={index}
              onClick={() => onSectionIDChange(index)}
              className={classNames({
                dot: true,
                selected: currentSectionID === index,
              })}
            >
              <span className="dot-legend">{pagesLabels[index]}</span>
            </div>
          ))}
      </div>
      <div
        id="snap-scroller-page-container"
        ref={divRef}
        onWheel={handleOnWheel}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{
          transform: `translate3d(0px, ${-scrollHeight}px, 0px)`,
          transition: 'all .7s ease',
        }}
      >
        {children}
      </div>
    </div>
  );
}

interface PageProps {
  children: React.ReactNode;
  sectionID: number;
  label: string;
}

function Page({ children, sectionID }: PageProps) {
  return (
    <div className="page" data-sectionid={sectionID}>
      {children}
    </div>
  );
}

Page.displayName = PAGE_COMPONENT_NAME;

export const SnapScroller = Object.assign(SnapScrollerComponent, {
  Page,
});
