<script setup>
defineProps({
  capitulo: { type: String, default: 'Capítulo 4 • Comunidade Cristã' },
  numero: { type: String, default: '1ª Diretriz' },
  referencia: { type: String, default: 'Rm 12.12' },
  titulo: { type: String, default: '' },
  subtitulo: { type: String, default: '' },
})
</script>

<template>
  <div class="slidev-layout h-full w-full flex flex-col bg-[#FDFBF7] text-[#1F2937] p-0 overflow-hidden">
    <!-- Cabeçalho fixo tradicional -->
    <header class="bg-[#1B365D] text-white px-8 py-2 border-b-4 border-[#C59B27] shrink-0">
      <div class="text-[11px] uppercase tracking-widest text-[#FCD34D] font-semibold">
        O Comportamento do Crente • {{ capitulo }}
      </div>
      <h1 class="font-serif-title font-bold text-white mt-0.5 whitespace-nowrap" style="font-size: 20px !important; line-height: 1.3 !important;">
        {{ numero }}: {{ titulo }} <span class="text-[#FDE68A] font-semibold" style="font-size: 18px !important;">({{ referencia }})</span>
      </h1>
      <div v-if="subtitulo" class="mt-0.5">
        <span class="text-[13.5px] italic text-[#E2E8F0] leading-tight block">{{ subtitulo }}</span>
      </div>
    </header>

    <!-- Corpo principal equilibrado para projeção sem cortes -->
    <main class="flex-1 px-8 py-2.5 text-[16.5px] leading-snug overflow-hidden flex flex-col justify-evenly">
      <slot />
    </main>
  </div>
</template>
