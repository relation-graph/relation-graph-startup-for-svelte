<script lang="ts">
  import Icon from '@iconify/svelte';
  import type { RGNode } from '@relation-graph/svelte';
  import './node-animations.scss';

  export let node: RGNode;
  export let checked = false;
  export let dragging = false;

  const iconMap: Record<string, string> = {
    desktop: 'lucide:monitor',
    burger: 'lucide:sandwich',
    delivery_truck: 'lucide:truck',
    fries: 'lucide:utensils',
    football: 'lucide:trophy'
  };

  const getIconName = (iconName?: unknown) => {
    if (typeof iconName !== 'string') return 'lucide:circle-help';
    return iconMap[iconName] || 'lucide:circle-help';
  };
</script>

{#if node.id === '2'}
  <div
    class="custom-root-node my-node-animation-01"
    data-checked={checked ? '1' : '0'}
    data-dragging={dragging ? '1' : '0'}
  >
    <div class="custom-root-label">
      {node.text}
    </div>
  </div>
{:else}
  <div
    class="custom-normal-node"
    data-checked={checked ? '1' : '0'}
    data-dragging={dragging ? '1' : '0'}
  >
    <Icon icon={getIconName(node.data?.myicon)} width="30" height="30" />
    <div class="my-node-text">
      {node.text}
    </div>
  </div>
{/if}
