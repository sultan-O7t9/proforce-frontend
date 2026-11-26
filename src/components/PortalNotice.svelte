<script lang="ts">
    import { twMerge } from "tailwind-merge";

    export let message: string = "";
    export let className: string = "";
</script>

<!-- Simple "coming soon" ribbon shown while the portals are offline. -->
<div
    role="status"
    class={twMerge(
        "font-pf-galano-grotesque bg-pf-ghost-white border-pf-navy/15 border-l-pf-yellow text-pf-navy flex w-full items-start gap-3 rounded-md border border-l-4 px-4 py-3.5 text-sm md:items-center md:px-5 md:text-[15px]",
        className,
    )}
>
    <svg
        class="text-pf-navy/70 mt-0.5 size-4.5 shrink-0 md:mt-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        aria-hidden="true"
    >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 11v6" stroke-linecap="round" />
        <circle cx="12" cy="7.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
    <p class="leading-6">
        <span class="font-semibold">Coming soon:</span>
        {message}
    </p>
</div>
