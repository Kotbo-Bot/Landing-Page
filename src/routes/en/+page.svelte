<script lang="ts">
  import Home from '$lib/pages/Home.svelte';

  let { data } = $props();
</script>

<Home jsonLd={data.jsonLd} />
