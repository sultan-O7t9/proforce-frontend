<script lang="ts">
    import { createEventDispatcher, onDestroy, tick } from 'svelte';
    import { twMerge } from 'tailwind-merge';
    import { debounce } from '@/lib/debounce';

    interface Option {
        label: string;
        value: string | number;
    }

    export let label: string = "";
    export let name: string = "";
    export let id: string = "";
    export let options: Option[] = [];
    export let placeholder: string = "Select Option";
    export let labelClass: string = "";
    export let containerClass: string = "";
    export let inputClass: string = "";
    export let iconClass: string = "";
    export let value: string | number = "";
    export let error: string = "";
    export let inModal: boolean = false;
    export let debounceMs: number = 150;
    export let noResultsText: string = "No results found";

    const dispatch = createEventDispatcher<{ change: string | number }>();
    const listboxId = `${id || name}-listbox`;

    let inputRef: HTMLInputElement;
    let listRef: HTMLUListElement;
    let isOpen = false;
    let isFocused = false;
    let query = "";          // what the user sees/types
    let filterTerm = "";     // debounced, normalized term used for filtering
    let highlightedIndex = -1;

    // Pre-normalize labels once per options change (not on every keystroke)
    $: indexedOptions = options.map((opt) => ({ opt, key: opt.label.toLowerCase() }));

    $: selectedOption = options.find((opt) => opt.value === value) ?? null;

    // Keep the text in sync with the selected value while the user isn't typing
    // (covers initial value, external resets, and selections).
    $: if (!isFocused) query = selectedOption ? selectedOption.label : "";

    // Empty term -> all options. Otherwise "starts with" matches first, then "contains".
    $: filteredOptions = (() => {
        if (!filterTerm) return options;
        const starts: Option[] = [];
        const contains: Option[] = [];
        for (const { opt, key } of indexedOptions) {
            const idx = key.indexOf(filterTerm);
            if (idx === 0) starts.push(opt);
            else if (idx > 0) contains.push(opt);
        }
        return starts.concat(contains);
    })();

    $: hasText = query.length > 0;

    const applyFilter = debounce((term: string) => {
        filterTerm = term;
        highlightedIndex = 0;
    }, debounceMs);

    onDestroy(() => applyFilter.cancel());

    function open() {
        if (isOpen) return;
        isOpen = true;
        highlightedIndex = Math.max(0, filteredOptions.findIndex((o) => o.value === value));
        scrollHighlightedIntoView();
    }

    function close() {
        isOpen = false;
        highlightedIndex = -1;
    }

    function handleInput(event: Event) {
        query = (event.target as HTMLInputElement).value;
        open();

        const term = query.trim().toLowerCase();
        if (!term) {
            // Nothing typed -> show everything right away
            applyFilter.cancel();
            filterTerm = "";
            highlightedIndex = 0;
        } else {
            applyFilter(term);
        }
    }

    function selectOption(opt: Option) {
        applyFilter.cancel();
        filterTerm = "";
        query = opt.label;
        close();
        if (opt.value !== value) {
            value = opt.value;
            dispatch('change', value);
        }
    }

    function clear() {
        applyFilter.cancel();
        filterTerm = "";
        query = "";
        if (value !== "") {
            value = "";
            dispatch('change', value);
        }
        inputRef?.focus();
        isOpen = true;
        highlightedIndex = 0;
    }

    function commitTypedText() {
        applyFilter.cancel();
        const term = query.trim().toLowerCase();

        if (!term) {
            // User wiped the text -> clear the selection
            if (value !== "") {
                value = "";
                dispatch('change', value);
            }
        } else {
            // Exact (case-insensitive) label match counts as a selection; otherwise revert
            const match = indexedOptions.find((o) => o.key === term);
            if (match && match.opt.value !== value) {
                value = match.opt.value;
                dispatch('change', value);
            }
        }
        filterTerm = "";
        query = selectedOption ? selectedOption.label : "";
    }

    function handleFocus() {
        isFocused = true;
        open();
    }

    function handleBlur() {
        isFocused = false;
        close();
        commitTypedText();
        // Re-sync in case the commit changed the selection
        tick().then(() => {
            if (!isFocused) query = selectedOption ? selectedOption.label : "";
        });
    }

    async function scrollHighlightedIntoView() {
        await tick();
        if (!listRef || highlightedIndex < 0) return;
        const el = listRef.querySelector<HTMLElement>(`[data-index="${highlightedIndex}"]`);
        el?.scrollIntoView({ block: 'nearest' });
    }

    function handleKeydown(event: KeyboardEvent) {
        switch (event.key) {
            case 'ArrowDown':
                event.preventDefault();
                if (!isOpen) return open();
                applyFilter.flush();
                if (filteredOptions.length) {
                    highlightedIndex = (highlightedIndex + 1) % filteredOptions.length;
                    scrollHighlightedIntoView();
                }
                break;
            case 'ArrowUp':
                event.preventDefault();
                if (!isOpen) return open();
                applyFilter.flush();
                if (filteredOptions.length) {
                    highlightedIndex = highlightedIndex <= 0 ? filteredOptions.length - 1 : highlightedIndex - 1;
                    scrollHighlightedIntoView();
                }
                break;
            case 'Enter':
                if (!isOpen) return;
                event.preventDefault(); // don't submit the form while picking
                applyFilter.flush();
                if (filteredOptions[highlightedIndex]) selectOption(filteredOptions[highlightedIndex]);
                break;
            case 'Escape':
                if (!isOpen) return;
                event.preventDefault();
                close();
                applyFilter.cancel();
                filterTerm = "";
                query = selectedOption ? selectedOption.label : "";
                break;
        }
    }
</script>

<div class={twMerge("w-full mb-1.5 relative", containerClass)}>
    {#if label}
        <label
            for={id}
            class={twMerge("block text-sm font-semibold text-pf-black mb-1.5 md:mb-3.5", labelClass)}
        >
            {label}
        </label>
    {/if}

    <!-- Hidden input carries the selected value for native form submission -->
    <input type="hidden" {name} {value} />

    <div class="relative w-full">
        <input
            bind:this={inputRef}
            type="text"
            {id}
            role="combobox"
            autocomplete="off"
            spellcheck="false"
            aria-autocomplete="list"
            aria-expanded={isOpen}
            aria-controls={listboxId}
            aria-activedescendant={isOpen && highlightedIndex >= 0 ? `${listboxId}-opt-${highlightedIndex}` : undefined}
            aria-invalid={!!error}
            {placeholder}
            value={query}
            on:input={handleInput}
            on:focus={handleFocus}
            on:blur={handleBlur}
            on:click={open}
            on:keydown={handleKeydown}
            class={twMerge(
                "w-full min-h-[52px] pl-5 pr-12 rounded-sm border bg-transparent text-pf-black placeholder-gray-400 placeholder:text-gray-400 text-sm focus:outline-none transition-colors",
                error
                    ? "border-red-500 focus:ring-1 focus:ring-red-500 bg-red-50/10"
                    : "border-black/20 hover:border-pf-navy-dark focus:border-pf-navy-dark focus:ring-1 focus:ring-pf-navy-dark",
                inputClass
            )}
        />

        <!-- Post-fix: clear button when there's text, chevron otherwise -->
        <div class="absolute inset-y-0 right-0 flex items-center pr-4">
            {#if hasText}
                <button
                    type="button"
                    tabindex="-1"
                    on:mousedown|preventDefault={() => {}}
                    on:click={clear}
                    class="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-pf-black focus:outline-none"
                    aria-label={`Clear ${label || 'selection'}`}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.75" stroke="currentColor" class="h-4 w-4">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            {:else}
                <svg
                    viewBox="0 0 14 8"
                    fill="none"
                    aria-hidden="true"
                    class={twMerge("pointer-events-none h-2 w-3.5 text-black/40 transition-transform", isOpen && "rotate-180", iconClass)}
                >
                    <path d="M1 1l6 6 6-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
            {/if}
        </div>
    </div>

    <!-- Dropdown -->
    {#if isOpen}
        <ul
            bind:this={listRef}
            id={listboxId}
            role="listbox"
            class={twMerge(
                "absolute left-0 right-0 z-50 mt-1.5 flex max-h-60 flex-col gap-1.25 overflow-y-auto rounded border border-black/20 bg-white px-2.5 py-3.5 shadow-[0px_2px_20px_rgba(0,0,0,0.1)]",
                inModal && "top-0 mt-0"
            )}
        >
            {#each filteredOptions as opt, i (opt.value)}
                <li
                    id={`${listboxId}-opt-${i}`}
                    data-index={i}
                    role="option"
                    aria-selected={opt.value === value}
                    on:mousedown|preventDefault={() => selectOption(opt)}
                    on:mousemove={() => (highlightedIndex = i)}
                    class={twMerge(
                        "w-full cursor-pointer rounded-[3px] px-4 py-3 text-left text-sm text-[#21314d] transition-colors",
                        i === highlightedIndex && "bg-[#f4f6f8] text-[#0d1833]",
                        opt.value === value && "font-medium text-[#0d1833]"
                    )}
                >
                    {opt.label}
                </li>
            {:else}
                <li class="px-4 py-3 text-sm text-gray-400" role="presentation">{noResultsText}</li>
            {/each}
        </ul>
    {/if}

    {#if error}
        <p class="absolute -bottom-5 text-xs text-red-500 font-medium">{error}</p>
    {/if}
</div>
