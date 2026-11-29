<template>
  <div class="slidev-layout cover h-full w-full flex flex-col justify-between p-12 bg-[#1B365D] text-[#FDFBF7] relative overflow-hidden">
    <!-- Borda decorativa clássica -->
    <div class="absolute inset-4 border-2 border-[#C59B27]/50 pointer-events-none"></div>
    <div class="absolute inset-5 border border-[#C59B27]/25 pointer-events-none"></div>

    <div class="z-10 flex justify-between items-center text-sm tracking-widest uppercase text-[#FCD34D] font-semibold">
      <span>Série: O Comportamento do Crente</span>
      <span>Encerramento do Ano</span>
    </div>

    <div class="z-10 my-auto text-center max-w-4xl mx-auto">
      <div class="inline-block px-4 py-1 mb-4 rounded-full border border-[#FCD34D]/60 text-[#FCD34D] text-xs uppercase tracking-widest">
        Revisão Panorâmica • Capítulos 4 e 5
      </div>
      <h1 class="font-serif-title text-4xl md:text-5xl font-bold leading-tight text-white mb-4">
        <slot name="title">As 10 Diretrizes de Paulo</slot>
      </h1>
      <p class="text-xl text-[#E2E8F0] font-light mb-6">
        <slot name="subtitle">Do Altar à Vida Diária — Romanos 12.12-16</slot>
      </p>
      <div class="w-24 h-1 bg-[#C59B27] mx-auto mb-6"></div>
      <div class="text-base text-[#F8FAFC]/90 max-w-2xl mx-auto leading-relaxed">
        <slot />
      </div>
    </div>

    <div class="z-10 flex justify-between items-center text-xs tracking-wider uppercase text-[#CBD5E1] border-t border-white/15 pt-4">
      <span>Texto Básico: Romanos 12.12-16</span>
      <span class="text-[#FCD34D] font-semibold">Saber • Sentir • Agir</span>
    </div>
  </div>
</template>
