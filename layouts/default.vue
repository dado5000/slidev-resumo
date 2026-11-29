<script setup>
defineProps({
  capitulo: { type: String, default: 'Encerramento do Ano' },
  titulo: { type: String, default: 'O Comportamento do Crente' },
})
</script>

<template>
  <div class="slidev-layout h-full w-full flex flex-col bg-[#FDFBF7] text-[#1F2937] p-0 overflow-hidden">
    <header class="bg-[#1B365D] text-white px-8 py-3 border-b-4 border-[#C59B27] shrink-0">
      <div class="text-xs uppercase tracking-widest text-[#FCD34D] font-semibold">
        O Comportamento do Crente • {{ capitulo }}
      </div>
      <h1 class="font-serif-title text-[23px] font-bold leading-snug text-white mt-0.5">
        {{ titulo }}
      </h1>
    </header>

    <main class="flex-1 px-8 py-4 text-[20px] leading-snug overflow-hidden flex flex-col justify-evenly">
      <slot />
    </main>
  </div>
</template>
