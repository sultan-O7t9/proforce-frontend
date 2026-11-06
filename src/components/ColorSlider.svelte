<script>
  import { onMount } from 'svelte';
  import Swiper from 'swiper';
  import { Pagination } from 'swiper/modules';

  // Import Swiper styles
  import 'swiper/css';
  import 'swiper/css/pagination';

  // Sample slides data, each containing a 3x3 grid (9 colors)
  export let slides = [
    {
      selectedName: 'Isle of Man Green • High Gloss',
      colors: [
        { hex: '#5e6367', name: 'Dark Slate' },
        { hex: '#1c1c1e', name: 'Jet Black' },
        { hex: '#d1d5db', name: 'Light Silver' },
        { hex: '#0097c5', name: 'Cyan Blue' },
        { hex: '#146538', name: 'Isle of Man Green', selected: true },
        { hex: '#484e53', name: 'Graphite' },
        { hex: '#d61111', name: 'Crimson Red' },
        { hex: '#2b1a4a', name: 'Midnight Purple' },
        { hex: '#f0c822', name: 'Bright Yellow' }
      ]
    },
    {
      selectedName: 'Frozen Portimao Blue • Matte',
      colors: [
        { hex: '#1b3b6f', name: 'Portimao Blue', selected: true },
        { hex: '#e63946', name: 'Sunset Orange' },
        { hex: '#2a9d8f', name: 'Teal' },
        { hex: '#e9c46a', name: 'Sand Gold' },
        { hex: '#f4a261', name: 'Coral' },
        { hex: '#e76f51', name: 'Terracotta' },
        { hex: '#353535', name: 'Charcoal' },
        { hex: '#3d5a80', name: 'Steel Blue' },
        { hex: '#98c1d9', name: 'Sky Blue' }
      ]
    }
  ];

  let swiperContainer;
  let swiperInstance;

  onMount(() => {
    swiperInstance = new Swiper(swiperContainer, {
      modules: [Pagination],
      slidesPerView: 1,
      spaceBetween: 20,
      pagination: {
        el: '.custom-swiper-pagination',
        clickable: true,
        dynamicBullets: true,
      },
    });

    return () => {
      if (swiperInstance) swiperInstance.destroy();
    };
  });

  function selectColor(slideIndex, color) {
    slides[slideIndex].colors.forEach(c => c.selected = false);
    color.selected = true;
    slides[slideIndex].selectedName = `${color.name} • High Gloss`;
    slides = [...slides];
  }
</script>

<div class="card-container">
  <div class="swiper" bind:this={swiperContainer}>
    <div class="swiper-wrapper">
      {#each slides as slide, slideIdx}
        <div class="swiper-slide">
          <div class="grid-container">
            {#each slide.colors as color}
              <button
                class="color-swatch"
                style="background-color: {color.hex};"
                aria-label={color.name}
                class:active={color.selected}
                on:click={() => selectColor(slideIdx, color)}
              />
            {/each}
          </div>
          <div class="color-title">{slide.selectedName}</div>
        </div>
      {/each}
    </div>

    <!-- Navigation Dots -->
    <div class="custom-swiper-pagination"></div>
  </div>
</div>

<style>
  .card-container {
    width: 380px;
    padding: 24px;
    background: #ffffff;
    border-radius: 28px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  }

  .grid-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
    margin-bottom: 24px;
  }

  .color-swatch {
    aspect-ratio: 1;
    border: none;
    border-radius: 16px;
    cursor: pointer;
    box-shadow:
      inset 0 2px 4px rgba(255, 255, 255, 0.3),
      inset 0 -2px 4px rgba(0, 0, 0, 0.2),
      0 4px 10px rgba(0, 0, 0, 0.08);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .color-swatch:hover {
    transform: scale(1.04);
  }

  .color-swatch.active {
    outline: 2px solid #1c1c1e;
    outline-offset: 2px;
  }

  .color-title {
    text-align: center;
    font-size: 1.05rem;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 20px;
  }

  /* Custom styling for Swiper pagination dots to match the design */
  .custom-swiper-pagination {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 6px;
  }

  :global(.custom-swiper-pagination .swiper-pagination-bullet) {
    width: 8px;
    height: 8px;
    background: #d1d5db;
    opacity: 1;
    transition: all 0.3s ease;
    margin: 0 !important;
  }

  :global(.custom-swiper-pagination .swiper-pagination-bullet-active) {
    background: #1e293b;
    width: 10px;
    height: 10px;
    border-radius: 50%;
  }
</style>