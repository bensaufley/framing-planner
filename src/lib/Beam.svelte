<script lang="ts">
  import { T } from '@threlte/core';
  import { BEAM_THICKNESS } from './buildWall';
  import type { Beam, FlatConfig } from './types';
  import type { MouseEventHandler } from 'svelte/elements';
  import type { IntersectionEvent } from '@threlte/extras';

  type Props = {
    beam: Beam;
    config: FlatConfig;
    flat?: boolean;
    highlight?: boolean;
  };

  let { beam, config, flat, highlight }: Props = $props();
  const id = $props.id();

  let { x, y, z, width, height, depth } = $derived.by(
    (): { [k in 'x' | 'y' | 'z' | 'width' | 'height' | 'depth']: number } => {
      switch (beam.type) {
        case 'plate':
          return {
            x: beam.x,
            y: config.height - beam.y - BEAM_THICKNESS,
            z: 0,
            width: beam.length,
            height: BEAM_THICKNESS,
            depth: 3.5,
          };
        case 'stud': {
          const offset = config.side === 'right' ? config.width - BEAM_THICKNESS : 0;
          return {
            x: Math.abs(beam.x - offset),
            y: config.height - beam.y - beam.length,
            z: 0,
            width: BEAM_THICKNESS,
            height: beam.length,
            depth: 3.5,
          };
        }
      }
    },
  );
</script>

{#if flat}
  <rect {x} {y} {width} {height} />
{:else}
  <T.Mesh position={[x, beam.y, z]}>
    <T.BoxGeometry args={[width, height, depth]} />
    <T.MeshBasicMaterial color={highlight ? '#fc4' : '#fb7'} />
  </T.Mesh>
{/if}
