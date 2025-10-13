<script lang="ts">
  import { clsx } from 'clsx';
  import type { ClassValue, EventHandler, MouseEventHandler } from 'svelte/elements';

  import styles from './editor.module.css';
  import Wall from './Wall.svelte';
  import type { FlatConfig } from './types';

  interface Props {
    class?: ClassValue | undefined;
    spacing?: number | undefined;
    addWall: (config: FlatConfig) => void;
  }

  const { addWall, class: className, spacing = 16 }: Props = $props();

  const id = $props.id();

  const DEFAULT_WIDTH = spacing * 4;

  let width = $state(DEFAULT_WIDTH);
  let height = $state(72);
  let side = $state<'left' | 'right'>('left');

  const reset = (e?: MouseEvent) => {
    e?.preventDefault();

    width = DEFAULT_WIDTH;
    height = 72;
    side = 'left';
  };

  const config = $derived({ width, height, spacing, side });

  const handleSubmit: EventHandler<SubmitEvent, HTMLFormElement> = (e) => {
    e.preventDefault();

    addWall(config);
    reset();
  };
</script>

<div class={clsx(className, styles.stack)}>
  <form onsubmit={handleSubmit}>
    <label for="{id}-width">
      Width:
      <input id="{id}-width" bind:value={width} type="number" min={1 / 8} step={1 / 8} />"
    </label>
    <label for="{id}-height">
      Height:
      <input id="{id}-height" bind:value={height} type="number" min={1 / 8} step={1 / 8} />"
    </label>
    <label for="{id}-side">
      From Side:
      <label for="{id}-sideLeft">
        <input type="radio" name="{id}-side" id="{id}-sideLeft" value="left" bind:group={side} />
        Left
      </label>
      <label for="{id}-sideRight">
        <input type="radio" name="{id}-side" id="{id}-sideRight" value="right" bind:group={side} />
        Right
      </label>
    </label>
    <button type="submit">Add</button>
    <button type="reset" onclick={reset}>Clear</button>
  </form>
  <div class={styles.diagram}>
    <Wall flat {config} />
  </div>
</div>
