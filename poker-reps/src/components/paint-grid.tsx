import { useRef, useState } from 'react';
import { Keyboard, View } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';

import { HandGrid } from '@/components/hand-grid';
import { handsAlong, paintHands, type Point } from '@/poker/charts';
import type { Spot } from '@/poker/spots';

type PaintGridProps = {
  spot: Spot;
  /** The mix that painted hands get. */
  mix: number[];
  selected: string;
  /** Called once per stroke, when the finger lifts. */
  onPaint: (hands: string[]) => void;
};

/** The hand grid, but dragging a finger across it paints hands instead of selecting one. */
export function PaintGrid({ spot, mix, selected, onPaint }: PaintGridProps) {
  const [width, setWidth] = useState(0);
  // The stroke is kept twice: state redraws the grid, and the ref is always current,
  // so the last few hands aren't lost if the finger lifts before a redraw.
  const [stroke, setStroke] = useState<string[]>([]);
  const strokeRef = useRef<{ hands: string[]; last: Point | null }>({ hands: [], last: null });

  function extendStroke({ x, y }: Point) {
    const current = strokeRef.current;
    const touched = handsAlong(current.last ?? { x, y }, { x, y }, width);
    current.last = { x, y };
    const added = touched.filter((hand) => !current.hands.includes(hand));
    if (added.length === 0) return;
    current.hands = [...current.hands, ...added];
    setStroke(current.hands);
  }

  function endStroke() {
    const { hands } = strokeRef.current;
    strokeRef.current = { hands: [], last: null };
    setStroke([]);
    if (hands.length > 0) onPaint(hands);
  }

  const pan = usePanGesture({
    // Starts on touch, before the page gets a chance to scroll.
    minDistance: 0,
    maxPointers: 1,
    disableReanimated: true,
    onBegin: (event) => {
      Keyboard.dismiss();
      extendStroke(event);
    },
    onUpdate: extendStroke,
    onFinalize: endStroke,
  });

  return (
    <GestureDetector gesture={pan}>
      <View onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
        {/* Touches go to the drag gesture. Screen readers can still activate each hand. */}
        <View pointerEvents="none">
          <HandGrid
            spot={stroke.length > 0 ? paintHands(spot, stroke, mix) : spot}
            selected={stroke.at(-1) ?? selected}
            onSelect={(hand) => onPaint([hand])}
            filter={null}
          />
        </View>
      </View>
    </GestureDetector>
  );
}
