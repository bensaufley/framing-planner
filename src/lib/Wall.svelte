<script lang="ts">
  import { T } from '@threlte/core';
  import { TransformControls, type IntersectionEvent } from '@threlte/extras';

  import buildWall from './buildWall';
  import Beam from './Beam.svelte';
  import type { FlatConfig, ThreeConfig } from './types';
  import { onMount } from 'svelte';

  type Props =
    | {
        config: FlatConfig;
        flat: true;
        selected?: never;
      }
    | {
        config: ThreeConfig;
        flat?: false;
        selected: string[];
      };

  let { selected = $bindable(), ...props }: Props = $props();
  const id = $props.id();

  const {
    config,
    config: { width, height },
  } = props;

  const beams = $derived(buildWall(config));

  const handleClick = (e: IntersectionEvent<MouseEvent>) => {
    selected = e.nativeEvent.metaKey ? (selected?.length ? selected.filter((v) => v !== id) : [id]) : [id];
  };

  const isSelected = $derived(selected!.includes(id));

  let isMeta = $state(false);
  $effect(() => {
    if (props.flat) return undefined;

    const handleKeyMod = (e: KeyboardEvent) => {
      isMeta = !!e.metaKey;
    };
    window.addEventListener('keydown', handleKeyMod);
    window.addEventListener('keyup', handleKeyMod);

    return () => {
      window.removeEventListener('keydown', handleKeyMod);
      window.removeEventListener('keyup', handleKeyMod);
    };
  });
</script>

{#if props.flat}
  <svg viewBox="0 0 {width} {height}">
    {#each beams as beam}
      <Beam {beam} {config} flat />
    {/each}
  </svg>
{:else}
  <TransformControls
    showX={!isMeta}
    showY={isMeta}
    showZ={!isMeta}
    mode={isMeta ? 'rotate' : 'translate'}
    visible={isSelected && selected!.length === 1}
    translationSnap={0.125}
  >
    <T.Group position={[props.config.x, 0, props.config.z]} onclick={handleClick}>
      {#each beams as beam}
        <Beam {beam} {config} highlight={isSelected} />
      {/each}
    </T.Group>
  </TransformControls>
{/if}
