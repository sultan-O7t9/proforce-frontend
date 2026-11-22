<script lang="ts">
    import { onMount, onDestroy } from 'svelte';
    import { twMerge } from 'tailwind-merge';

    interface CountryCode {
        code: string; // ISO 3166-1 alpha-2, lowercase
        name: string;
        dialCode: string;
    }

    const DEFAULT_COUNTRIES: CountryCode[] = [
        { code: "us", name: "USA", dialCode: "+1" },
        { code: "pk", name: "Pakistan", dialCode: "+92" },
        { code: "gb", name: "UK", dialCode: "+44" },
        { code: "ca", name: "Canada", dialCode: "+1" },
        { code: "ae", name: "UAE", dialCode: "+971" },
        { code: "sa", name: "Saudi Arabia", dialCode: "+966" },
        { code: "om", name: "Oman", dialCode: "+968" },
        { code: "qa", name: "Qatar", dialCode: "+974" },
        { code: "fr", name: "France", dialCode: "+33" },
        { code: "pt", name: "Portugal", dialCode: "+351" },
        { code: "ge", name: "Georgia", dialCode: "+995" },
        { code: "by", name: "Belarus", dialCode: "+375" },
    ];

    export let label: string | undefined = undefined;
    export let name: string;
    export let id: string;
    export let placeholder: string | undefined = undefined;
    export let labelClass: string = "";
    export let inputClass: string = "";
    export let containerClass: string = "";
    export let error: string = "";
    export let value: string = "";             // national number (without dial code)
    export let country: string = "us";         // selected ISO code (bindable)
    export let dialCode: string = "+1";        // selected dial code (bindable, read-only for parent)
    export let countries: CountryCode[] = DEFAULT_COUNTRIES;

    let isOpen = false;
    let containerRef: HTMLDivElement;

    $: selected = countries.find((c) => c.code === country) ?? countries[0];
    $: dialCode = selected.dialCode;

    function flagUrl(code: string) {
        return `https://flagcdn.com/${code}.svg`;
    }

    function toggleDropdown() {
        isOpen = !isOpen;
    }

    function selectCountry(code: string) {
        country = code;
        isOpen = false;
    }

    function handleClickOutside(event: MouseEvent) {
        if (containerRef && !containerRef.contains(event.target as Node)) {
            isOpen = false;
        }
    }

    function handleKeydown(event: KeyboardEvent) {
        if (event.key === "Escape") isOpen = false;
    }

    onMount(() => {
        document.addEventListener('click', handleClickOutside);
    });

    onDestroy(() => {
        document.removeEventListener('click', handleClickOutside);
    });
</script>

<div class={twMerge("w-full mb-1.5 relative", containerClass)} bind:this={containerRef}>
    {#if label}
        <label for={id} class={twMerge("block text-sm font-semibold text-pf-black mb-1.5 md:mb-3.5", labelClass)}>{label}</label>
    {/if}

    <div class="relative w-full">
        <div
            class={twMerge(
                "flex w-full items-center rounded-sm border transition-colors focus-within:ring-2",
                error
                    ? "border-red-500 focus-within:ring-red-500 bg-red-50/10"
                    : "border-pf-navy/30 focus-within:ring-pf-navy-dark/60",
                inputClass
            )}
        >
            <!-- Country Code Trigger -->
            <button
                type="button"
                on:click={toggleDropdown}
                on:keydown={handleKeydown}
                class="flex h-full shrink-0 cursor-pointer items-center gap-2.5 pl-3.75 focus:outline-none"
                aria-haspopup="listbox"
                aria-expanded={isOpen}
                aria-label={`Country code: ${selected.name} ${selected.dialCode}`}
            >
                <img src={flagUrl(selected.code)} alt="" class="h-5 w-7.5 rounded-[2px] object-cover" />
                <span class="text-pf-black/80 text-base leading-4 font-medium tracking-[5%]">{selected.dialCode}</span>
            </button>

            <input
                type="tel"
                inputmode="tel"
                autocomplete="tel-national"
                {id}
                {name}
                placeholder={placeholder ?? undefined}
                bind:value
                on:input
                on:keydown={handleKeydown}
                class="text-pf-black placeholder:text-pf-black/40 h-full w-full min-w-0 bg-transparent pr-3.75 pl-2.5 text-sm font-medium focus:outline-none"
            />
        </div>

        <!-- Keeps the dial code in native form posts -->
        <input type="hidden" name={`${name}-dial-code`} value={dialCode} />

        <!-- Country Code Dropdown -->
        {#if isOpen}
            <ul
                role="listbox"
                aria-label="Country codes"
                class="absolute right-0 left-0 z-50 mt-2 max-h-64 overflow-y-auto rounded-sm border border-black/20 bg-white p-1.5 shadow-xl"
            >
                {#each countries as c (c.code)}
                    <li role="option" aria-selected={c.code === selected.code}>
                        <button
                            type="button"
                            on:click|stopPropagation={() => selectCountry(c.code)}
                            on:keydown={handleKeydown}
                            class={twMerge(
                                "flex w-full cursor-pointer items-center gap-3 rounded-[0.2rem] px-4 py-3 text-left text-sm text-[#21314d] transition-colors hover:bg-[#f4f6f8] hover:text-[#0d1833]",
                                c.code === selected.code && "bg-[#f4f6f8] text-[#0d1833] font-medium"
                            )}
                        >
                            <img src={flagUrl(c.code)} alt="" class="h-4 w-6 rounded-[2px] object-cover" />
                            <span class="flex-1">{c.name}</span>
                            <span class="text-pf-black/60">{c.dialCode}</span>
                        </button>
                    </li>
                {/each}
            </ul>
        {/if}
    </div>

    <!-- Error Message Display -->
    {#if error}
        <p class="-bottom-5 absolute text-xs text-red-500 font-medium">{error}</p>
    {/if}
</div>
