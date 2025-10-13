<script lang="ts">
  import { Canvas } from '@threlte/core';

  import Viewer from './lib/Viewer.svelte';

  import styles from './styles.module.css';
  import Editor from './lib/Editor.svelte';
  import { type ThreeConfig, type FlatConfig } from './lib/types';

  let walls = $state<ThreeConfig[]>([]);

  const addWall = (config: FlatConfig) => {
    walls.push({
      ...config,
      x: 0,
      z: 0,
      rotate: 0,
    });
  };
</script>

<div class={styles.container}>
  <Editor class={styles.editor} {addWall} />
  <div class={styles.preview}>
    <Canvas>
      <Viewer bind:walls />
    </Canvas>
  </div>
</div>
