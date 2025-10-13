<script lang="ts">
  import { Canvas, T } from '@threlte/core';
  import { interactivity, OrbitControls, type IntersectionEvent } from '@threlte/extras';
  import type { FlatConfig, ThreeConfig } from './types';
  import Wall from './Wall.svelte';
  import { PerspectiveCamera } from 'three';

  interface Props {
    walls: ThreeConfig[];
  }

  let { walls = $bindable() }: Props = $props();

  interactivity();

  let selected = $state([]);
  let cameraRef = $state<PerspectiveCamera>();

  $effect(() => {
    cameraRef?.lookAt(0, 0, 0);
    cameraRef?.position.set(64, 64, 64);
  });

  const handleClick = (event: IntersectionEvent<MouseEvent>) => console.log(event);

  const maxBound = $derived(walls.reduce((max, v) => (v.x + v.width > max ? v.x + v.width : max), 64));
</script>

<T.PerspectiveCamera
  makeDefault
  position={[64, 64, 64]}
  oncreate={(ref) => {
    cameraRef = ref;
    ref.lookAt(0, 0, 0);
  }}
>
  <OrbitControls />
</T.PerspectiveCamera>

<T.GridHelper args={[maxBound, maxBound / 16]} onclick={handleClick} on:click={handleClick} />

{#each walls as wall}
  <Wall bind:selected config={wall} />
{/each}
